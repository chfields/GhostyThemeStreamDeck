"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __decoratorStart = (base) => [, , , __create(base?.[__knownSymbol("metadata")] ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name, decorators, target, extra) => {
  var fn, it, done, ctx, access2, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name]() {
    return __privateGet(this, extra);
  }, set [name](x) {
    return __privateSet(this, extra, x);
  } }, name));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name) : __name(target, name);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access2 = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name in x };
      if (k ^ 3) access2.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name];
      if (k > 2) access2.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name, desc), p ? k ^ 4 ? extra : desc : target;
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { websocketMask, websocketUnmask } = require("http");
    var {
      types: { isAnyArrayBuffer }
    } = require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module2.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module2.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib2 = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib2.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib2.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib2.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk2) {
      this[kBuffers].push(chunk2);
      this[kTotalLength] += chunk2.length;
    }
    function inflateOnData(chunk2) {
      this[kTotalLength] += chunk2.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk2);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk2, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk2.length;
        this._buffers.push(chunk2);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event2 = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event2.prototype, "target", { enumerable: true });
    Object.defineProperty(Event2.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event2 {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event2 {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event2 {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event2("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event: Event2,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values3 = params[k];
              if (!Array.isArray(values3)) values3 = [values3];
              return values3.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter2 = require("events");
    var https = require("https");
    var http2 = require("http");
    var net = require("net");
    var querystring = require("querystring");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL: URL2 } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter2 {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address2, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address2 !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address2, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address2, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address2 instanceof URL2) {
        parsedUrl = address2;
      } else {
        try {
          parsedUrl = new URL2(address2);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address2}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request2 = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request2(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request2(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address2);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk2 = this.read(this._readableState.length);
        websocket._receiver.write(chunk2);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk2) {
      if (!this[kWebSocket]._receiver.write(chunk2)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open4() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk2, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open4() {
            duplex._write(chunk2, encoding, callback);
          });
          return;
        }
        ws.send(chunk2, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter2 = require("events");
    var http2 = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter2 {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);
var wrapper_default = import_websocket.default;

// node_modules/@elgato/streamdeck/dist/index.js
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var import_node_process = require("node:process");
var import_node_os = require("node:os");
var Event = class {
  /**
   * Event that occurred.
   */
  type;
  /**
   * Initializes a new instance of the {@link Event} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    this.type = source.event;
  }
};
var ActionWithoutPayloadEvent = class extends Event {
  action;
  /**
   * Device identifier the action is associated with.
   */
  deviceId;
  /**
   * Initializes a new instance of the {@link ActionWithoutPayloadEvent} class.
   * @param action Action that raised the event.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(action2, source) {
    super(source);
    this.action = action2;
    this.deviceId = source.device;
  }
};
var ActionEvent = class extends ActionWithoutPayloadEvent {
  /**
   * Provides additional information about the event that occurred, e.g. how many `ticks` the dial was rotated, the current `state` of the action, etc.
   */
  payload;
  /**
   * Initializes a new instance of the {@link ActionEvent} class.
   * @param action Action that raised the event.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(action2, source) {
    super(action2, source);
    this.payload = source.payload;
  }
};
var ApplicationEvent = class extends Event {
  /**
   * Monitored application that was launched/terminated.
   */
  application;
  /**
   * Initializes a new instance of the {@link ApplicationEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    super(source);
    this.application = source.payload.application;
  }
};
var DeviceEvent = class extends Event {
  device;
  /**
   * Initializes a new instance of the {@link DeviceEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   * @param device Device that event is associated with.
   */
  constructor(source, device) {
    super(source);
    this.device = device;
  }
};
var DidReceiveDeepLinkEvent = class extends Event {
  /**
   * Deep-link URL routed from Stream Deck.
   */
  url;
  /**
   * Initializes a new instance of the {@link DidReceiveDeepLinkEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    super(source);
    this.url = new DeepLinkURL(source.payload.url);
  }
};
var PREFIX = "streamdeck://";
var DeepLinkURL = class _DeepLinkURL {
  /**
   * Fragment of the URL, with the number sign (#) omitted. For example, a URL of "/test#heading" would result in a {@link DeepLinkURL.fragment} of "heading".
   */
  fragment;
  /**
   * Original URL. For example, a URL of "/test?one=two#heading" would result in a {@link DeepLinkURL.href} of "/test?one=two#heading".
   */
  href;
  /**
   * Path of the URL; the full URL with the query and fragment omitted. For example, a URL of "/test?one=two#heading" would result in a {@link DeepLinkURL.path} of "/test".
   */
  path;
  /**
   * Query of the URL, with the question mark (?) omitted. For example, a URL of "/test?name=elgato&key=123" would result in a {@link DeepLinkURL.query} of "name=elgato&key=123".
   * Also see {@link DeepLinkURL.queryParameters}.
   */
  query;
  /**
   * Query string parameters parsed from the URL. Also see {@link DeepLinkURL.query}.
   */
  queryParameters;
  /**
   * Initializes a new instance of the {@link DeepLinkURL} class.
   * @param url URL of the deep-link, with the schema and authority omitted.
   */
  constructor(url) {
    const refUrl = new URL(`${PREFIX}${url}`);
    this.fragment = refUrl.hash.substring(1);
    this.href = refUrl.href.substring(PREFIX.length);
    this.path = _DeepLinkURL.parsePath(this.href);
    this.query = refUrl.search.substring(1);
    this.queryParameters = refUrl.searchParams;
  }
  /**
   * Parses the {@link DeepLinkURL.path} from the specified {@link href}.
   * @param href Partial URL that contains the path to parse.
   * @returns The path of the URL.
   */
  static parsePath(href) {
    const indexOf = (char) => {
      const index = href.indexOf(char);
      return index >= 0 ? index : href.length;
    };
    return href.substring(0, Math.min(indexOf("?"), indexOf("#")));
  }
};
var SendToPluginEvent = class extends Event {
  action;
  /**
   * Payload sent from the property inspector.
   */
  payload;
  /**
   * Initializes a new instance of the {@link SendToPluginEvent} class.
   * @param action Action that raised the event.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(action2, source) {
    super(source);
    this.action = action2;
    this.payload = source.payload;
  }
};
var DidReceiveGlobalSettingsEvent = class extends Event {
  /**
   * Settings associated with the event.
   */
  settings;
  /**
   * Initializes a new instance of the {@link DidReceiveGlobalSettingsEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    super(source);
    this.settings = source.payload.settings;
  }
};
function getSettings(connection, context) {
  return new Promise((resolve3) => {
    const callback = (ev) => {
      if (ev.context == context) {
        resolve3(ev.payload.settings);
        connection.removeListener("didReceiveSettings", callback);
      }
    };
    connection.on("didReceiveSettings", callback);
    connection.send({
      event: "getSettings",
      context
    });
  });
}
var Action = class {
  connection;
  /**
   * Unique identifier of the instance of the action; this can be used to update the action on the Stream Deck, e.g. its title, settings, etc.
   */
  id;
  /**
   * Unique identifier (UUID) of the action as defined within the plugin's manifest's actions collection.
   */
  manifestId;
  /**
   * Initializes a new instance of the {@see Action} class.
   * @param connection Connection with Stream Deck.
   * @param source Source of the action.
   */
  constructor(connection, source) {
    this.connection = connection;
    this.id = source.context;
    this.manifestId = source.action;
  }
  /**
   * Gets the settings associated this action instance. See also {@link Action.setSettings}.
   * @template U The type of settings associated with the action.
   * @returns Promise containing the action instance's settings.
   */
  getSettings() {
    return getSettings(this.connection, this.id);
  }
  /**
   * Sends the {@link payload} to the current property inspector associated with this action instance. The plugin can also receive information from the property inspector via
   * {@link UIClient.onSendToPlugin} and {@link SingletonAction.onSendToPlugin} allowing for bi-directional communication.
   * @template T The type of the payload received from the property inspector.
   * @param payload Payload to send to the property inspector.
   * @returns `Promise` resolved when {@link payload} has been sent to the property inspector.
   */
  sendToPropertyInspector(payload) {
    return this.connection.send({
      event: "sendToPropertyInspector",
      context: this.id,
      payload
    });
  }
  /**
   * Sets the feedback for the current layout associated with this action instance, allowing for the visual items to be updated. Layouts are a powerful way to provide dynamic information
   * to users, and can be assigned in the manifest, or dynamically via {@link Action.setFeedbackLayout}.
   *
   * The {@link feedback} payload defines which items within the layout will be updated, and are identified by their property name (defined as the `key` in the layout's definition).
   * The values can either by a complete new definition, a `string` for layout item types of `text` and `pixmap`, or a `number` for layout item types of `bar` and `gbar`.
   *
   * For example, given the following custom layout definition saved relatively to the plugin at "layouts/MyCustomLayout.json".
   * ```
   * {
   *   "id": "MyCustomLayout",
   *   "items": [{
   *     "key": "text_item", // <-- Key used to identify which item is being updated.
   *     "type": "text",
   *     "rect": [16, 10, 136, 24],
   *     "alignment": "left",
   *     "value": "Some default value"
   *   }]
   * }
   * ```
   *
   * And the layout assigned to an action within the manifest.
   * ```
   * {
   *   "Actions": [{
   *     "Encoder": {
   *       "Layout": "layouts/MyCustomLayout.json"
   *     }
   *   }]
   * }
   * ```
   *
   * The layout item's text can be updated dynamically via.
   * ```
   * action.setFeedback(ctx, {
   *  // "text_item" matches a "key" within the layout's JSON file.
   *   text_item: "Some new value"
   * })
   * ```
   *
   * Alternatively, more information can be updated.
   * ```
   * action.setFeedback(ctx, {
   *   text_item: { // <-- "text_item" matches a "key" within the layout's JSON file.
   *     value: "Some new value",
   *     alignment: "center"
   *   }
   * });
   * ```
   * @param feedback Object containing information about the layout items to be updated.
   * @returns `Promise` resolved when the request to set the {@link feedback} has been sent to Stream Deck.
   */
  setFeedback(feedback) {
    return this.connection.send({
      event: "setFeedback",
      context: this.id,
      payload: feedback
    });
  }
  /**
   * Sets the layout associated with this action instance. The layout must be either a built-in layout identifier, or path to a local layout JSON file within the plugin's folder.
   * Use in conjunction with {@link Action.setFeedback} to update the layout's current items' settings.
   * @param layout Name of a pre-defined layout, or relative path to a custom one.
   * @returns `Promise` resolved when the new layout has been sent to Stream Deck.
   */
  setFeedbackLayout(layout) {
    return this.connection.send({
      event: "setFeedbackLayout",
      context: this.id,
      payload: {
        layout
      }
    });
  }
  /**
   * Sets the {@link image} to be display for this action instance.
   *
   * NB: The image can only be set by the plugin when the the user has not specified a custom image.
   * @param image Image to display; this can be either a path to a local file within the plugin's folder, a base64 encoded `string` with the mime type declared (e.g. PNG, JPEG, etc.),
   * or an SVG `string`. When `undefined`, the image from the manifest will be used.
   * @param options Additional options that define where and how the image should be rendered.
   * @returns `Promise` resolved when the request to set the {@link image} has been sent to Stream Deck.
   */
  setImage(image, options) {
    return this.connection.send({
      event: "setImage",
      context: this.id,
      payload: {
        image,
        ...options
      }
    });
  }
  /**
   * Sets the {@link settings} associated with this action instance. Use in conjunction with {@link Action.getSettings}.
   * @param settings Settings to persist.
   * @returns `Promise` resolved when the {@link settings} are sent to Stream Deck.
   */
  setSettings(settings) {
    return this.connection.send({
      event: "setSettings",
      context: this.id,
      payload: settings
    });
  }
  /**
   * Sets the current {@link state} of this action instance; only applies to actions that have multiple states defined within the manifest.
   * @param state State to set; this be either 0, or 1.
   * @returns `Promise` resolved when the request to set the state of an action instance has been sent to Stream Deck.
   */
  setState(state) {
    return this.connection.send({
      event: "setState",
      context: this.id,
      payload: {
        state
      }
    });
  }
  /**
   * Sets the {@link title} displayed for this action instance. See also {@link SingletonAction.onTitleParametersDidChange}.
   *
   * NB: The title can only be set by the plugin when the the user has not specified a custom title.
   * @param title Title to display; when `undefined` the title within the manifest will be used.
   * @param options Additional options that define where and how the title should be rendered.
   * @returns `Promise` resolved when the request to set the {@link title} has been sent to Stream Deck.
   */
  setTitle(title, options) {
    return this.connection.send({
      event: "setTitle",
      context: this.id,
      payload: {
        title,
        ...options
      }
    });
  }
  /**
   * Sets the trigger (interaction) {@link descriptions} associated with this action instance. Descriptions are shown within the Stream Deck application, and informs the user what
   * will happen when they interact with the action, e.g. rotate, touch, etc. When {@link descriptions} is `undefined`, the descriptions will be reset to the values provided as part
   * of the manifest.
   *
   * NB: Applies to encoders (dials / touchscreens) found on Stream Deck+ devices.
   * @param descriptions Descriptions that detail the action's interaction.
   * @returns `Promise` resolved when the request to set the {@link descriptions} has been sent to Stream Deck.
   */
  setTriggerDescription(descriptions) {
    return this.connection.send({
      event: "setTriggerDescription",
      context: this.id,
      payload: descriptions || {}
    });
  }
  /**
   * Temporarily shows an alert (i.e. warning), in the form of an exclamation mark in a yellow triangle, on this action instance. Used to provide visual feedback when an action failed.
   * @returns `Promise` resolved when the request to show an alert has been sent to Stream Deck.
   */
  showAlert() {
    return this.connection.send({
      event: "showAlert",
      context: this.id
    });
  }
  /**
   * Temporarily shows an "OK" (i.e. success), in the form of a check-mark in a green circle, on this action instance. Used to provide visual feedback when an action successfully
   * executed.
   * @returns `Promise` resolved when the request to show an "OK" has been sent to Stream Deck.
   */
  showOk() {
    return this.connection.send({
      event: "showOk",
      context: this.id
    });
  }
};
var ActionClient = class {
  connection;
  manifest;
  settingsClient;
  uiClient;
  /**
   * Logger scoped to this class.
   */
  logger;
  /**
   * Initializes a new instance of the {@link ActionClient} class.
   * @param connection Underlying connection with the Stream Deck.
   * @param manifest Manifest associated with the plugin.
   * @param settingsClient Client responsible for managing settings.
   * @param uiClient Client responsible for interacting with the UI / property inspector.
   * @param logger Logger responsible for capturing log entries.
   */
  constructor(connection, manifest2, settingsClient, uiClient, logger) {
    this.connection = connection;
    this.manifest = manifest2;
    this.settingsClient = settingsClient;
    this.uiClient = uiClient;
    this.logger = logger.createScope("ActionClient");
  }
  /**
   * Creates an {@link Action} controller capable of interacting with Stream Deck.
   * @param id The instance identifier of the action to control; identifiers are supplied as part of events emitted by this client, and are accessible via {@link Action.id}.
   * @returns The {@link Action} controller.
   */
  createController(id) {
    return new Action(this.connection, {
      action: "",
      context: id
    });
  }
  /**
   * Occurs when the user presses a dial (Stream Deck+). Also see {@link ActionClient.onDialUp}.
   *
   * NB: For other action types see {@link ActionClient.onKeyDown}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDialDown(listener) {
    return this.connection.disposableOn("dialDown", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the user rotates a dial (Stream Deck+).
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDialRotate(listener) {
    return this.connection.disposableOn("dialRotate", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the user releases a pressed dial (Stream Deck+). Also see {@link ActionClient.onDialDown}.
   *
   * NB: For other action types see {@link ActionClient.onKeyUp}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDialUp(listener) {
    return this.connection.disposableOn("dialUp", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the user presses a action down. Also see {@link ActionClient.onKeyUp}.
   *
   * NB: For dials / touchscreens see {@link ActionClient.onDialDown}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onKeyDown(listener) {
    return this.connection.disposableOn("keyDown", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the user releases a pressed action. Also see {@link ActionClient.onKeyDown}.
   *
   * NB: For dials / touchscreens see {@link ActionClient.onDialUp}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onKeyUp(listener) {
    return this.connection.disposableOn("keyUp", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the user updates an action's title settings in the Stream Deck application. Also see {@link ActionClient.setTitle}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onTitleParametersDidChange(listener) {
    return this.connection.disposableOn("titleParametersDidChange", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the user taps the touchscreen (Stream Deck+).
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onTouchTap(listener) {
    return this.connection.disposableOn("touchTap", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when an action appears on the Stream Deck due to the user navigating to another page, profile, folder, etc. This also occurs during startup if the action is on the "front
   * page". An action refers to _all_ types of actions, e.g. keys, dials,
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onWillAppear(listener) {
    return this.connection.disposableOn("willAppear", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when an action disappears from the Stream Deck due to the user navigating to another page, profile, folder, etc. An action refers to _all_ types of actions, e.g. keys,
   * dials, touchscreens, pedals, etc.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onWillDisappear(listener) {
    return this.connection.disposableOn("willDisappear", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Registers the action with the Stream Deck, routing all events associated with the {@link SingletonAction.manifestId} to the specified {@link action}.
   * @param action The action to register.
   * @example
   * ＠action({ UUID: "com.elgato.test.action" })
   * class MyCustomAction extends SingletonAction {
   *     public onKeyDown(ev: KeyDownEvent) {
   *         // Do some awesome thing.
   *     }
   * }
   *
   * streamDeck.actions.registerAction(new MyCustomAction());
   */
  registerAction(action2) {
    if (action2.manifestId === void 0) {
      throw new Error("The action's manifestId cannot be undefined.");
    }
    if (!this.manifest.Actions.some((a) => a.UUID === action2.manifestId)) {
      this.logger.warn(`Failed to route action: manifestId (UUID) ${action2.manifestId} was not found in the manifest.`);
      return;
    }
    const addEventListener = (manifestId, client, eventFn, listener) => {
      const boundedListener = listener?.bind(action2);
      if (boundedListener === void 0) {
        return;
      }
      eventFn(client).bind(client)(async (ev) => {
        if (ev.action.manifestId == manifestId) {
          await boundedListener(ev);
        }
      });
    };
    addEventListener(action2.manifestId, this, (emitter) => emitter.onDialDown, action2.onDialDown);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onDialUp, action2.onDialUp);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onDialRotate, action2.onDialRotate);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onKeyDown, action2.onKeyDown);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onKeyUp, action2.onKeyUp);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onTitleParametersDidChange, action2.onTitleParametersDidChange);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onTouchTap, action2.onTouchTap);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onWillAppear, action2.onWillAppear);
    addEventListener(action2.manifestId, this, (emitter) => emitter.onWillDisappear, action2.onWillDisappear);
    addEventListener(action2.manifestId, this.settingsClient, (emitter) => emitter.onDidReceiveSettings, action2.onDidReceiveSettings);
    addEventListener(action2.manifestId, this.uiClient, (emitter) => emitter.onPropertyInspectorDidAppear, action2.onPropertyInspectorDidAppear);
    addEventListener(action2.manifestId, this.uiClient, (emitter) => emitter.onPropertyInspectorDidDisappear, action2.onPropertyInspectorDidDisappear);
    addEventListener(action2.manifestId, this.uiClient, (emitter) => emitter.onSendToPlugin, action2.onSendToPlugin);
  }
};
Symbol.dispose ??= /* @__PURE__ */ Symbol("Symbol.dispose");
function deferredDisposable(dispose) {
  let isDisposed = false;
  const guardedDispose = () => {
    if (!isDisposed) {
      dispose();
      isDisposed = true;
    }
  };
  return {
    [Symbol.dispose]: guardedDispose,
    dispose: guardedDispose
  };
}
var EventEmitter = class {
  /**
   * Underlying collection of events and their listeners.
   */
  events = /* @__PURE__ */ new Map();
  /**
   * Adds the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the {@link listener} added.
   */
  addListener(eventName, listener) {
    return this.on(eventName, listener);
  }
  /**
   * Adds the event {@link listener} for the event named {@link eventName}, and returns a disposable capable of removing the event listener.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns A disposable that removes the listener when disposed.
   */
  disposableOn(eventName, listener) {
    this.addListener(eventName, listener);
    return deferredDisposable(() => this.removeListener(eventName, listener));
  }
  /**
   * Emits the {@link eventName}, invoking all event listeners with the specified {@link args}.
   * @param eventName Name of the event.
   * @param args Arguments supplied to each event listener.
   * @returns `true` when there was a listener associated with the event; otherwise `false`.
   */
  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);
    if (listeners === void 0) {
      return false;
    }
    for (let i = 0; i < listeners.length; ) {
      const { listener, once: once2 } = listeners[i];
      if (once2) {
        listeners.splice(i, 1);
      } else {
        i++;
      }
      listener(...args);
    }
    return true;
  }
  /**
   * Gets the event names with event listeners.
   * @returns Event names.
   */
  eventNames() {
    return Array.from(this.events.keys());
  }
  /**
   * Gets the number of event listeners for the event named {@link eventName}. When a {@link listener} is defined, only matching event listeners are counted.
   * @param eventName Name of the event.
   * @param listener Optional event listener to count.
   * @returns Number of event listeners.
   */
  listenerCount(eventName, listener) {
    const listeners = this.events.get(eventName);
    if (listeners === void 0 || listener == void 0) {
      return listeners?.length || 0;
    }
    let count = 0;
    listeners.forEach((ev) => {
      if (ev.listener === listener) {
        count++;
      }
    });
    return count;
  }
  /**
   * Gets the event listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @returns The event listeners.
   */
  listeners(eventName) {
    return Array.from(this.events.get(eventName) || []).map(({ listener }) => listener);
  }
  /**
   * Removes the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} removed.
   */
  off(eventName, listener) {
    const listeners = this.events.get(eventName) || [];
    for (let i = listeners.length - 1; i >= 0; i--) {
      if (listeners[i].listener === listener) {
        listeners.splice(i, 1);
      }
    }
    return this;
  }
  /**
   * Adds the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} added.
   */
  on(eventName, listener) {
    return this.add(eventName, (listeners) => listeners.push({ listener }));
  }
  /**
   * Adds the **one-time** event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} added.
   */
  once(eventName, listener) {
    return this.add(eventName, (listeners) => listeners.push({ listener, once: true }));
  }
  /**
   * Adds the event {@link listener} to the beginning of the listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} prepended.
   */
  prependListener(eventName, listener) {
    return this.add(eventName, (listeners) => listeners.splice(0, 0, { listener }));
  }
  /**
   * Adds the **one-time** event {@link listener} to the beginning of the listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} prepended.
   */
  prependOnceListener(eventName, listener) {
    return this.add(eventName, (listeners) => listeners.splice(0, 0, { listener, once: true }));
  }
  /**
   * Removes all event listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @returns This instance with the event listeners removed
   */
  removeAllListeners(eventName) {
    this.events.delete(eventName);
    return this;
  }
  /**
   * Removes the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} removed.
   */
  removeListener(eventName, listener) {
    return this.off(eventName, listener);
  }
  /**
   * Adds the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param fn Function responsible for adding the new event handler function.
   * @returns This instance with event {@link listener} added.
   */
  add(eventName, fn) {
    let listeners = this.events.get(eventName);
    if (listeners === void 0) {
      listeners = [];
      this.events.set(eventName, listeners);
    }
    fn(listeners);
    return this;
  }
};
var PromiseCompletionSource = class {
  /**
   * The underlying promise that this instance is managing.
   */
  _promise;
  /**
   * Delegate used to reject the promise.
   */
  _reject;
  /**
   * Delegate used to resolve the promise.
   */
  _resolve;
  /**
   * Wraps an underlying Promise{T}, exposing the resolve and reject delegates as methods, allowing for it to be awaited, resolved, or rejected externally.
   */
  constructor() {
    this._promise = new Promise((resolve3, reject) => {
      this._resolve = resolve3;
      this._reject = reject;
    });
  }
  /**
   * Gets the underlying promise being managed by this instance.
   * @returns The promise.
   */
  get promise() {
    return this._promise;
  }
  /**
   * Rejects the promise, causing any awaited calls to throw.
   * @param reason The reason for rejecting the promise.
   */
  setException(reason) {
    if (this._reject) {
      this._reject(reason);
    }
  }
  /**
   * Sets the result of the underlying promise, allowing any awaited calls to continue invocation.
   * @param value The value to resolve the promise with.
   */
  setResult(value) {
    if (this._resolve) {
      this._resolve(value);
    }
  }
};
var Version = class {
  /**
   * Build version number.
   */
  build;
  /**
   * Major version number.
   */
  major;
  /**
   * Minor version number.
   */
  minor;
  /**
   * Patch version number.
   */
  patch;
  /**
   * Initializes a new instance of the {@link Version} class.
   * @param value Value to parse the version from.
   */
  constructor(value) {
    const result = value.match(/^(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?$/);
    if (result === null) {
      throw new Error(`Invalid format; expected "{major}[.{minor}[.{patch}[.{build}]]]" but was "${value}"`);
    }
    [, this.major, this.minor, this.patch, this.build] = [...result.map((value2) => parseInt(value2) || 0)];
  }
  /**
   * Compares this instance to the {@link other} {@link Version}.
   * @param other The {@link Version} to compare to.
   * @returns `-1` when this instance is less than the {@link other}, `1` when this instance is greater than {@link other}, otherwise `0`.
   */
  compareTo(other) {
    const segments = ({ major, minor, build, patch }) => [major, minor, build, patch];
    const thisSegments = segments(this);
    const otherSegments = segments(other);
    for (let i = 0; i < 4; i++) {
      if (thisSegments[i] < otherSegments[i]) {
        return -1;
      } else if (thisSegments[i] > otherSegments[i]) {
        return 1;
      }
    }
    return 0;
  }
  /** @inheritdoc */
  toString() {
    return `${this.major}.${this.minor}`;
  }
};
function createConnection(registrationParameters, logger) {
  return new PluginConnection(registrationParameters, logger);
}
var PluginConnection = class extends EventEmitter {
  registrationParameters;
  /**
   * Version of Stream Deck this instance is connected to.
   */
  version;
  /**
   * Used to ensure {@link StreamDeckConnection.connect} is invoked as a singleton; `false` when a connection is occurring or established.
   */
  canConnect = true;
  /**
   * Connection between the plugin and the Stream Deck in the form of a promise; once connected to the Stream Deck and the plugin has been registered, the promised is resolved and
   * the connection becomes available.
   */
  connection = new PromiseCompletionSource();
  /**
   * Logger scoped to this class.
   */
  logger;
  /**
   * Initializes a new instance of the {@link StreamDeckConnection} class.
   * @param registrationParameters Registration parameters used to establish a connection with the Stream Deck; these are automatically supplied as part of the command line arguments
   * when the plugin is ran by the Stream Deck.
   * @param logger Logger responsible for capturing log entries.
   */
  constructor(registrationParameters, logger) {
    super();
    this.registrationParameters = registrationParameters;
    this.logger = logger.createScope("StreamDeckConnection");
    this.version = new Version(registrationParameters.info.application.version);
  }
  /**
   * Establishes a connection with the Stream Deck, allowing for the plugin to send and receive messages.
   * @returns A promise that is resolved when a connection has been established.
   */
  async connect() {
    if (this.canConnect) {
      this.canConnect = false;
      this.logger.debug("Connecting to Stream Deck.");
      const webSocket = new wrapper_default(`ws://127.0.0.1:${this.registrationParameters.port}`);
      webSocket.on("error", () => this.resetConnection());
      webSocket.on("close", () => this.resetConnection());
      webSocket.on("message", (data) => this.tryEmit(data));
      webSocket.once("open", () => {
        webSocket.send(JSON.stringify({
          event: this.registrationParameters.registerEvent,
          uuid: this.registrationParameters.pluginUUID
        }));
        this.logger.debug("Successfully connected to Stream Deck.");
        this.connection.setResult(webSocket);
      });
    }
    await this.connection.promise;
  }
  /**
   * Sends the commands to the Stream Deck, once the connection has been established and the plugin registered.
   * @param command Command being sent.
   * @returns `Promise` resolved when the command is sent to Stream Deck.
   */
  async send(command) {
    const connection = await this.connection.promise;
    const message = JSON.stringify(command);
    this.logger.trace(message);
    connection.send(message);
  }
  /**
   * Resets the {@link StreamDeckConnection.connection}.
   */
  resetConnection() {
    this.canConnect = true;
    this.connection.setException();
    this.connection = new PromiseCompletionSource();
  }
  /**
   * Attempts to emit the {@link data} that was received from the {@link StreamDeckConnection.connection}.
   * @param data Event message data received from the Stream Deck.
   */
  tryEmit(data) {
    try {
      const message = JSON.parse(data.toString());
      if (message.event) {
        this.logger.trace(`${data}`);
        this.emit(message.event, message);
      } else {
        this.logger.warn(`Received unknown message: ${data}`);
      }
    } catch (err) {
      this.logger.error(`Failed to parse message: ${data}`, err);
    }
  }
};
var DeviceType;
(function(DeviceType2) {
  DeviceType2[DeviceType2["StreamDeck"] = 0] = "StreamDeck";
  DeviceType2[DeviceType2["StreamDeckMini"] = 1] = "StreamDeckMini";
  DeviceType2[DeviceType2["StreamDeckXL"] = 2] = "StreamDeckXL";
  DeviceType2[DeviceType2["StreamDeckMobile"] = 3] = "StreamDeckMobile";
  DeviceType2[DeviceType2["CorsairGKeys"] = 4] = "CorsairGKeys";
  DeviceType2[DeviceType2["StreamDeckPedal"] = 5] = "StreamDeckPedal";
  DeviceType2[DeviceType2["CorsairVoyager"] = 6] = "CorsairVoyager";
  DeviceType2[DeviceType2["StreamDeckPlus"] = 7] = "StreamDeckPlus";
})(DeviceType || (DeviceType = {}));
var supportedLanguages = ["de", "en", "es", "fr", "ja", "zh_CN"];
var BarSubType;
(function(BarSubType2) {
  BarSubType2[BarSubType2["Rectangle"] = 0] = "Rectangle";
  BarSubType2[BarSubType2["DoubleRectangle"] = 1] = "DoubleRectangle";
  BarSubType2[BarSubType2["Trapezoid"] = 2] = "Trapezoid";
  BarSubType2[BarSubType2["DoubleTrapezoid"] = 3] = "DoubleTrapezoid";
  BarSubType2[BarSubType2["Groove"] = 4] = "Groove";
})(BarSubType || (BarSubType = {}));
var RegistrationParameter;
(function(RegistrationParameter2) {
  RegistrationParameter2["Port"] = "-port";
  RegistrationParameter2["Info"] = "-info";
  RegistrationParameter2["PluginUUID"] = "-pluginUUID";
  RegistrationParameter2["RegisterEvent"] = "-registerEvent";
})(RegistrationParameter || (RegistrationParameter = {}));
var Target;
(function(Target2) {
  Target2[Target2["HardwareAndSoftware"] = 0] = "HardwareAndSoftware";
  Target2[Target2["Hardware"] = 1] = "Hardware";
  Target2[Target2["Software"] = 2] = "Software";
})(Target || (Target = {}));
var RegistrationParameters = class {
  /**
   * Object containing information about the Stream Deck, this plugin, the user's operating system, user's Stream Deck devices, etc.
   */
  info;
  /**
   * Unique identifier assigned to the plugin by Stream Deck; this value is used in conjunction with specific commands used to identify the source of the request, e.g. "getGlobalSettings".
   */
  pluginUUID;
  /**
   * Port used by the web socket responsible for communicating messages between the plugin and the Stream Deck.
   */
  port;
  /**
   * Name of the event used as part of the registration procedure when a connection with the Stream Deck is being established.
   */
  registerEvent;
  /**
   * Initializes a new instance of the {@link RegistrationParameters} class.
   * @param args Command line arguments supplied by Stream Deck when launching this plugin, used to parse the required registration parameters.
   * @param logger Logger responsible for capturing log entries.
   */
  constructor(args, logger) {
    const scopedLogger = logger.createScope("RegistrationParameters");
    for (let i = 0; i < args.length - 1; i++) {
      const param = args[i];
      const value = args[++i];
      switch (param) {
        case RegistrationParameter.Port:
          scopedLogger.debug(`port=${value}`);
          this.port = value;
          break;
        case RegistrationParameter.PluginUUID:
          scopedLogger.debug(`pluginUUID=${value}`);
          this.pluginUUID = value;
          break;
        case RegistrationParameter.RegisterEvent:
          scopedLogger.debug(`registerEvent=${value}`);
          this.registerEvent = value;
          break;
        case RegistrationParameter.Info:
          scopedLogger.debug(`info=${value}`);
          this.info = JSON.parse(value);
          break;
        default:
          i--;
          break;
      }
    }
    const invalidArgs = [];
    const validate = (name, value) => {
      if (value === void 0) {
        invalidArgs.push(name);
      }
    };
    validate(RegistrationParameter.Port, this.port);
    validate(RegistrationParameter.PluginUUID, this.pluginUUID);
    validate(RegistrationParameter.RegisterEvent, this.registerEvent);
    validate(RegistrationParameter.Info, this.info);
    if (invalidArgs.length > 0) {
      throw new Error(`Unable to establish a connection with Stream Deck, missing command line arguments: ${invalidArgs.join(", ")}`);
    }
  }
};
var DeviceClient = class {
  connection;
  /**
   * Collection of tracked Stream Deck devices.
   */
  devices = /* @__PURE__ */ new Map();
  /**
   * Initializes a new instance of the {@link DeviceClient} class.
   * @param connection Connection with Stream Deck.
   */
  constructor(connection) {
    this.connection = connection;
    connection.registrationParameters.info.devices.forEach((dev) => {
      this.devices.set(dev.id, {
        ...dev,
        isConnected: false
      });
    });
    connection.on("deviceDidConnect", ({ device: id, deviceInfo }) => {
      this.devices.set(id, Object.assign(this.devices.get(id) || {}, {
        id,
        isConnected: true,
        ...deviceInfo
      }));
    });
    connection.on("deviceDidDisconnect", ({ device: id }) => {
      const device = this.devices.get(id);
      if (device !== void 0) {
        device.isConnected = false;
      }
    });
  }
  /**
   * Gets the number of Stream Deck devices currently being tracked.
   * @returns The device count.
   */
  get length() {
    return this.devices.size;
  }
  /**
   * Gets the iterator capable of iterating the collection of Stream Deck devices.
   * @returns Collection of Stream Deck devices
   */
  [Symbol.iterator]() {
    return this.devices.values();
  }
  /**
   * Iterates over each {@link Device} and invokes the {@link callback} function.
   * @param callback Function to invoke for each {@link Device}.
   */
  forEach(callback) {
    this.devices.forEach((value) => callback(value));
  }
  /**
   * Gets the Stream Deck {@link Device} associated with the specified {@link deviceId}.
   * @param deviceId Identifier of the Stream Deck device.
   * @returns The Stream Deck device information; otherwise `undefined` if a device with the {@link deviceId} does not exist.
   */
  getDeviceById(deviceId) {
    return this.devices.get(deviceId);
  }
  /**
   * Occurs when a Stream Deck device is connected. Also see {@link DeviceClient.onDeviceDidConnect}.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDeviceDidConnect(listener) {
    return this.connection.disposableOn("deviceDidConnect", (ev) => listener(new DeviceEvent(ev, {
      ...ev.deviceInfo,
      ...{ id: ev.device, isConnected: true }
    })));
  }
  /**
   * Occurs when a Stream Deck device is disconnected. Also see {@link DeviceClient.onDeviceDidDisconnect}.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDeviceDidDisconnect(listener) {
    return this.connection.disposableOn("deviceDidDisconnect", (ev) => listener(new DeviceEvent(ev, {
      ...this.devices.get(ev.device),
      ...{ id: ev.device, isConnected: false }
    })));
  }
};
var __isDebugMode = void 0;
function get(path12, source) {
  const props = path12.split(".");
  return props.reduce((obj, prop) => obj && obj[prop], source);
}
function isDebugMode() {
  if (__isDebugMode === void 0) {
    __isDebugMode = process.execArgv.some((arg) => {
      const name = arg.split("=")[0];
      return name === "--inspect" || name === "--inspect-brk" || name === "--inspect-port";
    });
  }
  return __isDebugMode;
}
function getPluginUUID() {
  const name = import_node_path.default.basename(process.cwd());
  const suffixIndex = name.lastIndexOf(".sdPlugin");
  return suffixIndex < 0 ? name : name.substring(0, suffixIndex);
}
var I18nProvider = class _I18nProvider {
  language;
  /**
   * Determines whether a log should be written when a resource could not be found.
   */
  logMissingKey = true;
  /**
   * Default language to be used when a resource does not exist for the desired language.
   */
  static DEFAULT_LANGUAGE = "en";
  /**
   * Collection of loaded locales and their translations.
   */
  locales = /* @__PURE__ */ new Map();
  /**
   * Logger scoped to this class.
   */
  logger;
  /**
   * Initializes a new instance of the {@link I18nProvider} class.
   * @param language The default language to be used when retrieving translations for a given key.
   * @param manifest Manifest that accompanies the plugin.
   * @param logger Logger responsible for capturing log entries.
   */
  constructor(language, manifest2, logger) {
    this.language = language;
    this.logger = logger.createScope("I18nProvider");
    this.loadLocales(manifest2);
  }
  /**
   * Gets the translation for the specified {@link key} from the resources defined for {@link language}. When the key is not found, the default language is checked.
   * @param key Key that represents the translation.
   * @param language Optional language to get the translation for; otherwise the default language.
   * @returns The translation; otherwise an empty string.
   */
  translate(key, language = this.language) {
    const translation = this.translateOrDefault(key, language);
    if (translation === void 0 && this.logMissingKey) {
      this.logger.warn(`Missing translation: ${key}`);
    }
    return translation || "";
  }
  /**
   * Loads all known locales from the current working directory.
   * @param manifest Manifest that accompanies the plugin.
   */
  loadLocales(manifest2) {
    for (const filePath of import_node_fs.default.readdirSync(process.cwd())) {
      const { ext, name } = import_node_path.default.parse(filePath);
      const lng = name;
      if (ext.toLowerCase() == ".json" && supportedLanguages.includes(lng)) {
        const contents = this.readFile(filePath);
        if (contents !== void 0) {
          this.locales.set(lng, contents);
        }
      }
    }
    this.locales.set(_I18nProvider.DEFAULT_LANGUAGE, {
      ...manifest2,
      ...this.locales.get(_I18nProvider.DEFAULT_LANGUAGE) || {}
    });
  }
  /**
   * Reads the contents of the {@link filePath} and parses it as JSON.
   * @param filePath File path to read.
   * @returns Parsed object; otherwise `undefined`.
   */
  readFile(filePath) {
    try {
      const contents = import_node_fs.default.readFileSync(filePath, { flag: "r" })?.toString();
      return JSON.parse(contents);
    } catch (err) {
      this.logger.error(`Failed to load translations from ${filePath}`, err);
    }
  }
  /**
   * Gets the resource for the specified {@link key}; when the resource is not available for the {@link language}, the default language is used.
   * @param key Key that represents the translation.
   * @param language Language to retrieve the resource from.
   * @returns The resource; otherwise the default language's resource, or `undefined`.
   */
  translateOrDefault(key, language = this.language) {
    if (language === _I18nProvider.DEFAULT_LANGUAGE) {
      return get(key, this.locales.get(language))?.toString();
    }
    return get(key, this.locales.get(language))?.toString() || get(key, this.locales.get(_I18nProvider.DEFAULT_LANGUAGE))?.toString();
  }
};
var LogLevel;
(function(LogLevel2) {
  LogLevel2[LogLevel2["ERROR"] = 0] = "ERROR";
  LogLevel2[LogLevel2["WARN"] = 1] = "WARN";
  LogLevel2[LogLevel2["INFO"] = 2] = "INFO";
  LogLevel2[LogLevel2["DEBUG"] = 3] = "DEBUG";
  LogLevel2[LogLevel2["TRACE"] = 4] = "TRACE";
})(LogLevel || (LogLevel = {}));
var FileTarget = class {
  options;
  /**
   * File path where logs will be written.
   */
  filePath;
  /**
   * Current size of the logs that have been written to the {@link FileTarget.filePath}.
   */
  size = 0;
  /**
   * Initializes a new instance of the {@link FileTarget} class.
   * @param options Options that defines how logs should be written to the local file system.
   */
  constructor(options) {
    this.options = options;
    this.filePath = this.getLogFilePath();
    this.reIndex();
  }
  /**
   * @inheritdoc
   */
  write({ level, message, error }) {
    const fd = import_node_fs.default.openSync(this.filePath, "a");
    const write = (message2) => {
      import_node_fs.default.writeSync(fd, message2);
      this.size += message2.length;
    };
    try {
      write(`${(/* @__PURE__ */ new Date()).toISOString()} ${LogLevel[level].padEnd(5)} ${message}${import_node_os.EOL}`);
      if (error !== void 0) {
        if (error instanceof Object && "message" in error && error.message && error.message !== "") {
          write(`${error.message}${import_node_os.EOL}`);
        }
        if (error instanceof Object && "stack" in error && error.stack) {
          write(`${error.stack}${import_node_os.EOL}`);
        }
      }
    } finally {
      import_node_fs.default.closeSync(fd);
    }
    if (this.size >= this.options.maxSize) {
      this.reIndex();
      this.size = 0;
    }
  }
  /**
   * Gets the file path to an indexed log file.
   * @param index Optional index of the log file to be included as part of the file name.
   * @returns File path that represents the indexed log file.
   */
  getLogFilePath(index = 0) {
    return import_node_path.default.join(this.options.dest, `${this.options.fileName}.${index}.log`);
  }
  /**
   * Gets the log files associated with this file target, including past and present.
   * @returns Log file entries.
   */
  getLogFiles() {
    const regex = /^\.(\d+)\.log$/;
    return import_node_fs.default.readdirSync(this.options.dest, { withFileTypes: true }).reduce((prev, entry) => {
      if (entry.isDirectory() || entry.name.indexOf(this.options.fileName) < 0) {
        return prev;
      }
      const match = entry.name.substring(this.options.fileName.length).match(regex);
      if (match?.length !== 2) {
        return prev;
      }
      prev.push({
        path: import_node_path.default.join(this.options.dest, entry.name),
        index: parseInt(match[1])
      });
      return prev;
    }, []).sort(({ index: a }, { index: b }) => {
      return a < b ? -1 : a > b ? 1 : 0;
    });
  }
  /**
   * Re-indexes the existing log files associated with this file target, removing old log files whose index exceeds the {@link FileTargetOptions.maxFileCount}, and renaming the
   * remaining log files, leaving index "0" free for a new log file.
   */
  reIndex() {
    if (!import_node_fs.default.existsSync(this.options.dest)) {
      import_node_fs.default.mkdirSync(this.options.dest);
      return;
    }
    const logFiles = this.getLogFiles();
    for (let i = logFiles.length - 1; i >= 0; i--) {
      const log = logFiles[i];
      if (i >= this.options.maxFileCount - 1) {
        import_node_fs.default.rmSync(log.path);
      } else {
        import_node_fs.default.renameSync(log.path, this.getLogFilePath(i + 1));
      }
    }
  }
};
var Logger = class _Logger {
  /**
   * Backing field for the {@link Logger.level}.
   */
  _level;
  /**
   * Options that define the loggers behavior.
   */
  options;
  /**
   * Scope associated with this {@link Logger}.
   */
  scope;
  /**
   * Initializes a new instance of the {@link Logger} class.
   * @param opts Options that define the loggers behavior.
   */
  constructor(opts) {
    this.options = { ...opts };
    this.scope = this.options.scope === void 0 || this.options.scope.trim() === "" ? "" : `${this.options.scope}: `;
    if (typeof this.options.level !== "function") {
      this.setLevel(this.options.level);
    }
  }
  /**
   * Gets the {@link LogLevel}.
   * @returns The {@link LogLevel}.
   */
  get level() {
    if (this._level !== void 0) {
      return this._level;
    }
    return typeof this.options.level === "function" ? this.options.level() : this.options.level;
  }
  /**
   * Creates a scoped logger with the given {@link scope}; logs created by scoped-loggers include their scope to enable their source to be easily identified.
   * @param scope Value that represents the scope of the new logger.
   * @returns The scoped logger, or this instance when {@link scope} is not defined.
   */
  createScope(scope) {
    scope = scope.trim();
    if (scope === "") {
      return this;
    }
    return new _Logger({
      ...this.options,
      level: () => this.level,
      scope: this.options.scope ? `${this.options.scope}->${scope}` : scope
    });
  }
  /**
   * Writes a debug log {@link message}.
   * @param message Message to write to the log.
   * @param error Optional error to log with the {@link message}.
   * @returns This instance for chaining.
   */
  debug(message, error) {
    return this.log(LogLevel.DEBUG, message, error);
  }
  /**
   * Writes an error log {@link message}.
   * @param message Message to write to the log.
   * @param error Optional error to log with the {@link message}.
   * @returns This instance for chaining.
   */
  error(message, error) {
    return this.log(LogLevel.ERROR, message, error);
  }
  /**
   * Writes an info log {@link message}.
   * @param message Message to write to the log.
   * @param error Optional error to log with the {@link message}.
   * @returns This instance for chaining.
   */
  info(message, error) {
    return this.log(LogLevel.INFO, message, error);
  }
  /**
   * Sets the log-level that determines which logs should be written. The specified level will be inherited by all scoped loggers unless they have log-level explicitly defined.
   * @param level The log-level that determines which logs should be written; when `undefined`, the level will be inherited from the parent logger, or default to the environment level.
   * @returns This instance for chaining.
   */
  setLevel(level) {
    if ((level === LogLevel.DEBUG || level === LogLevel.TRACE) && !isDebugMode()) {
      this._level = LogLevel.INFO;
      this.warn(`Log level cannot be set to ${LogLevel[level]} whilst not in debug mode.`);
    } else {
      this._level = level;
    }
    return this;
  }
  /**
   * Write a trace log {@link message}.
   * @param message Message to write to the log.
   * @param error Optional error to log with the {@link message}.
   * @returns This instance for chaining.
   */
  trace(message, error) {
    return this.log(LogLevel.TRACE, message, error);
  }
  /**
   * Writes a warning log {@link message}.
   * @param message Message to write to the log.
   * @param error Optional error to log with the {@link message}.
   * @returns This instance for chaining.
   */
  warn(message, error) {
    return this.log(LogLevel.WARN, message, error);
  }
  /**
   * Writes a log {@link message} with the specified {@link level}.
   * @param level Log level of the message, printed as part of the overall log message.
   * @param message Message to write to the log.
   * @param error Optional error to log with the {@link message}.
   * @returns This instance for chaining.
   */
  log(level, message, error) {
    if (level <= this.level) {
      this.options.target.write({
        level,
        message: `${this.scope}${message}`,
        error
      });
    }
    return this;
  }
};
function createLogger() {
  const target = new FileTarget({
    dest: import_node_path.default.join((0, import_node_process.cwd)(), "logs"),
    fileName: getPluginUUID(),
    maxFileCount: 10,
    maxSize: 50 * 1024 * 1024
  });
  const logger = new Logger({
    level: isDebugMode() ? LogLevel.DEBUG : LogLevel.INFO,
    target
  });
  process.once("uncaughtException", (err) => logger.error("Process encountered uncaught exception", err));
  return logger;
}
var manifest;
var softwareMinimumVersion;
function getSoftwareMinimumVersion() {
  return softwareMinimumVersion ??= new Version(getManifest().Software.MinimumVersion);
}
function getManifest() {
  return manifest ??= readManifest();
}
function readManifest() {
  const path12 = (0, import_node_path.join)(process.cwd(), "manifest.json");
  if (!(0, import_node_fs.existsSync)(path12)) {
    throw new Error("Failed to read manifest.json as the file does not exist.");
  }
  return JSON.parse((0, import_node_fs.readFileSync)(path12, {
    encoding: "utf-8",
    flag: "r"
  }).toString());
}
function requiresVersion(minimumVersion, streamDeckVersion, feature) {
  const required = {
    major: Math.floor(minimumVersion),
    minor: minimumVersion % 1 * 10,
    patch: 0,
    build: 0
  };
  if (streamDeckVersion.compareTo(required) === -1) {
    throw new Error(`[ERR_NOT_SUPPORTED]: ${feature} requires Stream Deck version ${required.major}.${required.minor} or higher, but current version is ${streamDeckVersion.major}.${streamDeckVersion.minor}; please update Stream Deck and the "Software.MinimumVersion" in the plugin's manifest to "${required.major}.${required.minor}" or higher.`);
  } else if (getSoftwareMinimumVersion().compareTo(required) === -1) {
    throw new Error(`[ERR_NOT_SUPPORTED]: ${feature} requires Stream Deck version ${required.major}.${required.minor} or higher; please update the "Software.MinimumVersion" in the plugin's manifest to "${required.major}.${required.minor}" or higher.`);
  }
}
var ProfileClient = class {
  connection;
  /**
   * Initializes a new instance of the {@link ProfileClient} class.
   * @param connection Connection with Stream Deck.
   */
  constructor(connection) {
    this.connection = connection;
  }
  /**
   * Requests the Stream Deck switches the current profile of the specified {@link deviceId} to the {@link profile}; when no {@link profile} is provided the previously active profile
   * is activated.
   *
   * NB: Plugins may only switch to profiles distributed with the plugin, as defined within the manifest, and cannot access user-defined profiles.
   * @param deviceId Unique identifier of the device where the profile should be set.
   * @param profile Optional name of the profile to switch to; when `undefined` the previous profile will be activated. Name must be identical to the one provided in the manifest.
   * @param page Optional page to show when switching to the {@link profile}, indexed from 0. When `undefined`, the page that was previously visible (when switching away from the
   * profile) will be made visible.
   * @returns `Promise` resolved when the request to switch the `profile` has been sent to Stream Deck.
   */
  switchToProfile(deviceId, profile, page) {
    if (page !== void 0) {
      requiresVersion(6.5, this.connection.version, "Switching to a profile page");
    }
    return this.connection.send({
      event: "switchToProfile",
      context: this.connection.registrationParameters.pluginUUID,
      device: deviceId,
      payload: {
        page,
        profile
      }
    });
  }
};
var SettingsClient = class {
  connection;
  /**
   * Initializes a new instance of the {@link SettingsClient} class.
   * @param connection Connection with Stream Deck.
   */
  constructor(connection) {
    this.connection = connection;
  }
  /**
   * Gets the global settings associated with the plugin. Use in conjunction with {@link SettingsClient.setGlobalSettings}.
   * @template T The type of global settings associated with the plugin.
   * @returns Promise containing the plugin's global settings.
   */
  getGlobalSettings() {
    return new Promise((resolve3) => {
      this.connection.once("didReceiveGlobalSettings", (ev) => resolve3(ev.payload.settings));
      this.connection.send({
        event: "getGlobalSettings",
        context: this.connection.registrationParameters.pluginUUID
      });
    });
  }
  /**
   * Occurs when the global settings are requested using {@link SettingsClient.getGlobalSettings}, or when the the global settings were updated by the property inspector.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDidReceiveGlobalSettings(listener) {
    return this.connection.disposableOn("didReceiveGlobalSettings", (ev) => listener(new DidReceiveGlobalSettingsEvent(ev)));
  }
  /**
   * Occurs when the settings associated with an action instance are requested using {@link SettingsClient.getSettings}, or when the the settings were updated by the property inspector.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDidReceiveSettings(listener) {
    return this.connection.disposableOn("didReceiveSettings", (ev) => listener(new ActionEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Sets the global {@link settings} associated the plugin. **Note**, these settings are only available to this plugin, and should be used to persist information securely. Use in
   * conjunction with {@link SettingsClient.getGlobalSettings}.
   * @param settings Settings to save.
   * @returns `Promise` resolved when the global `settings` are sent to Stream Deck.
   * @example
   * streamDeck.settings.setGlobalSettings({
   *   apiKey,
   *   connectedDate: new Date()
   * })
   */
  setGlobalSettings(settings) {
    return this.connection.send({
      event: "setGlobalSettings",
      context: this.connection.registrationParameters.pluginUUID,
      payload: settings
    });
  }
};
var System = class {
  connection;
  /**
   * Initializes a new instance of the {@link System} class.
   * @param connection Connection with Stream Deck.
   */
  constructor(connection) {
    this.connection = connection;
  }
  /**
   * Occurs when a monitored application is launched. Monitored applications can be defined in the manifest via the {@link Manifest.ApplicationsToMonitor} property.
   * Also see {@link System.onApplicationDidTerminate}.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onApplicationDidLaunch(listener) {
    return this.connection.disposableOn("applicationDidLaunch", (ev) => listener(new ApplicationEvent(ev)));
  }
  /**
   * Occurs when a monitored application terminates. Monitored applications can be defined in the manifest via the {@link Manifest.ApplicationsToMonitor} property.
   * Also see {@link System.onApplicationDidLaunch}.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onApplicationDidTerminate(listener) {
    return this.connection.disposableOn("applicationDidTerminate", (ev) => listener(new ApplicationEvent(ev)));
  }
  /**
   * Occurs when a deep-link message is routed to the plugin from Stream Deck. One-way deep-link messages can be sent to plugins from external applications using the URL format
   * `streamdeck://plugins/message/<PLUGIN_UUID>/{MESSAGE}`.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDidReceiveDeepLink(listener) {
    requiresVersion(6.5, this.connection.version, "Receiving deep-link messages");
    return this.connection.disposableOn("didReceiveDeepLink", (ev) => listener(new DidReceiveDeepLinkEvent(ev)));
  }
  /**
   * Occurs when the computer wakes up.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onSystemDidWakeUp(listener) {
    return this.connection.disposableOn("systemDidWakeUp", (ev) => listener(new Event(ev)));
  }
  /**
   * Opens the specified `url` in the user's default browser.
   * @param url URL to open.
   * @returns `Promise` resolved when the request to open the `url` has been sent to Stream Deck.
   */
  openUrl(url) {
    return this.connection.send({
      event: "openUrl",
      payload: {
        url
      }
    });
  }
};
var UIClient = class {
  connection;
  /**
   *
   * @param connection Connection with Stream Deck.
   */
  constructor(connection) {
    this.connection = connection;
  }
  /**
   * Occurs when the property inspector associated with the action becomes visible, i.e. the user selected an action in the Stream Deck application. Also see {@link UIClient.onPropertyInspectorDidDisappear}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onPropertyInspectorDidAppear(listener) {
    return this.connection.disposableOn("propertyInspectorDidAppear", (ev) => listener(new ActionWithoutPayloadEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when the property inspector associated with the action becomes invisible, i.e. the user unselected the action in the Stream Deck application. Also see {@link UIClient.onPropertyInspectorDidAppear}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onPropertyInspectorDidDisappear(listener) {
    return this.connection.disposableOn("propertyInspectorDidDisappear", (ev) => listener(new ActionWithoutPayloadEvent(new Action(this.connection, ev), ev)));
  }
  /**
   * Occurs when a message was sent to the plugin _from_ the property inspector. The plugin can also send messages _to_ the property inspector using {@link Action.sendToPropertyInspector}.
   * @template TPayload The type of the payload received from the property inspector.
   * @template TSettings The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onSendToPlugin(listener) {
    return this.connection.disposableOn("sendToPlugin", (ev) => listener(new SendToPluginEvent(new Action(this.connection, ev), ev)));
  }
};
var StreamDeck = class {
  /**
   * Private backing field for {@link StreamDeck.actions}.
   */
  _actions;
  /**
   * Private backing field for {@link StreamDeck.connection}.
   */
  _connection;
  /**
   * Private backing field for {@link StreamDeck.devices}.
   */
  _devices;
  /**
   * Private backing field for {@link StreamDeck.i18n}.
   */
  _i18n;
  /**
   * Private backing field for {@link StreamDeck.logger}.
   */
  _logger;
  /**
   * Private backing field for {@link StreamDeck.manifest}.
   */
  _manifest;
  /**
   * Private backing field for {@link StreamDeck.profiles};
   */
  _profiles;
  /**
   * Private backing field for {@link StreamDeck.registrationParameters}
   */
  _registrationParameters;
  /**
   * Private backing field for {@link StreamDeck.settings}.
   */
  _settings;
  /**
   * Private backing field for {@link StreamDeck.system};
   */
  _system;
  /**
   * Private backing field for {@link StreamDeck.ui}.
   */
  _ui;
  /**
   * Provides information about, and methods for interacting with, actions associated with the Stream Deck plugin.
   * @returns The {@link ActionClient}.
   */
  get actions() {
    return this._actions ??= new ActionClient(this.connection, this.manifest, this.settings, this.ui, this.logger);
  }
  /**
   * Collection of known Stream Deck devices associated with the computer.
   * @returns The collection of {@link Device}.
   */
  get devices() {
    return this._devices ??= new DeviceClient(this.connection);
  }
  /**
   * Internalization provider for retrieving translations from locally defined resources, see {@link https://docs.elgato.com/sdk/plugins/localization}
   * @returns The {@link I18nProvider}.
   */
  get i18n() {
    return this._i18n ??= new I18nProvider(this.registrationParameters.info.application.language, this.manifest, this.logger);
  }
  /**
   * Information about the plugin, and the Stream Deck application.
   * @returns The {@link RegistrationInfo}.
   */
  get info() {
    return this.registrationParameters.info;
  }
  /**
   * Local file logger; logs can be found within the plugins directory under the "./logs" folder. Log files are re-indexed at 50MiB, with the 10 most recent log files being retained.
   * @returns The {@link Logger}.
   */
  get logger() {
    return this._logger ??= createLogger();
  }
  /**
   * Manifest associated with the plugin.
   * @returns The {@link Manifest}.
   */
  get manifest() {
    return this._manifest ??= getManifest();
  }
  /**
   * Provides interaction with Stream Deck profiles.
   * @returns The {@link ProfileClient}.
   */
  get profiles() {
    return this._profiles ??= new ProfileClient(this.connection);
  }
  /**
   * Provides management of settings associated with the Stream Deck plugin.
   * @returns The {@link System}.
   */
  get settings() {
    return this._settings ??= new SettingsClient(this.connection);
  }
  /**
   * Provides events and methods for interacting with the system, e.g. monitoring applications or when the system wakes, etc.
   * @returns The {@link System}.
   */
  get system() {
    return this._system ??= new System(this.connection);
  }
  /**
   * Provides interaction with the Stream Deck UI (aka property inspector).
   * @returns The {@link UIClient}.
   */
  get ui() {
    return this._ui ??= new UIClient(this.connection);
  }
  /**
   * Singleton connection used throughout the plugin.
   * @returns The {@link StreamDeckConnection}.
   */
  get connection() {
    return this._connection ??= createConnection(this.registrationParameters, this.logger);
  }
  /**
   * Registration parameters supplied to the plugin from Stream Deck.
   * @returns The {@link RegistrationParameters}
   */
  get registrationParameters() {
    return this._registrationParameters ??= new RegistrationParameters(process.argv, this.logger);
  }
  /**
   * Establishes the connection with the Stream Deck.
   * @returns A promise resolved when the connection was established.
   */
  connect() {
    if (this._devices === void 0) {
      this._devices = new DeviceClient(this.connection);
    }
    return this.connection.connect();
  }
};
function action(definition) {
  const manifestId = definition.UUID;
  return function(target, context) {
    return class extends target {
      /**
       * The universally-unique value that identifies the action within the manifest.
       */
      manifestId = manifestId;
    };
  };
}
var SingletonAction = class {
  /**
   * The universally-unique value that identifies the action within the manifest.
   */
  manifestId;
};
var streamDeck = new StreamDeck();

// src/actions/GhosttyWindowAction.ts
var fs8 = __toESM(require("node:fs"));
var path6 = __toESM(require("node:path"));

// src/services/ThemePickerClient.ts
var fs2 = __toESM(require("fs"));
var path2 = __toESM(require("path"));
var http = __toESM(require("http"));
var os = __toESM(require("os"));
var ThemePickerClient = class {
  // Check port file every 5 seconds
  constructor() {
    this.cachedPort = null;
    this.lastPortCheck = 0;
    this.portCheckInterval = 5e3;
    this.portFilePath = path2.join(os.homedir(), ".ghostty-api-port");
  }
  /**
   * Get the API port from the port file
   */
  async getPort() {
    const now = Date.now();
    if (this.cachedPort && now - this.lastPortCheck < this.portCheckInterval) {
      return this.cachedPort;
    }
    try {
      if (!fs2.existsSync(this.portFilePath)) {
        this.cachedPort = null;
        return null;
      }
      const content = fs2.readFileSync(this.portFilePath, "utf-8").trim();
      const port = parseInt(content, 10);
      if (isNaN(port) || port < 1 || port > 65535) {
        this.cachedPort = null;
        return null;
      }
      this.cachedPort = port;
      this.lastPortCheck = now;
      return port;
    } catch {
      this.cachedPort = null;
      return null;
    }
  }
  /**
   * Make an HTTP request to the API
   */
  request(method, path12) {
    return new Promise(async (resolve3, reject) => {
      const port = await this.getPort();
      if (!port) {
        reject(new Error("GhosttyThemePicker not running (no port file)"));
        return;
      }
      const options = {
        hostname: "localhost",
        port,
        path: path12,
        method,
        headers: {
          "Content-Type": "application/json"
        },
        timeout: 5e3
      };
      const req = http.request(options, (res) => {
        let data = "";
        res.on("data", (chunk2) => {
          data += chunk2;
        });
        res.on("end", () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            try {
              resolve3(JSON.parse(data));
            } catch {
              reject(new Error("Invalid JSON response"));
            }
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${data}`));
          }
        });
      });
      req.on("error", (err) => {
        this.cachedPort = null;
        reject(err);
      });
      req.on("timeout", () => {
        req.destroy();
        reject(new Error("Request timeout"));
      });
      req.end();
    });
  }
  /**
   * Check if GhosttyThemePicker is running and responding
   */
  async isAvailable() {
    try {
      await this.health();
      return true;
    } catch {
      return false;
    }
  }
  /**
   * Get health status
   */
  async health() {
    return this.request("GET", "/api/health");
  }
  /**
   * Get all Ghostty windows with their Claude states
   */
  async getWindows() {
    const response = await this.request("GET", "/api/windows");
    return response.windows.map((window) => ({ ...window, source: "ghostty" }));
  }
  /**
   * Focus a specific window
   */
  async focusWindow(windowId) {
    await this.request("POST", `/api/windows/${windowId}/focus`);
  }
  /**
   * Launch a new Ghostty window with a random theme
   */
  async launchRandom() {
    return this.request("POST", "/api/launch-random");
  }
  /**
   * Get all configured workstreams
   */
  async getWorkstreams() {
    const response = await this.request("GET", "/api/workstreams");
    return response.workstreams;
  }
  /**
   * Launch a workstream by ID
   */
  async launchWorkstream(id) {
    return this.request("POST", `/api/workstreams/${id}/launch`);
  }
  /**
   * Open the Quick Launch panel on the Mac
   */
  async openQuickLaunch() {
    await this.request("POST", "/api/quick-launch");
  }
};

// src/services/DesktopSessionClient.ts
var fs3 = __toESM(require("node:fs/promises"));
var os2 = __toESM(require("node:os"));
var path4 = __toESM(require("node:path"));

// src/services/desktopSessions.ts
var path3 = __toESM(require("node:path"));
var STOPPED_ASKING_MS = 24 * 60 * 60 * 1e3;
function resolveState(status, hook) {
  switch (status) {
    case "waiting":
      return "asking";
    case "busy":
      return "working";
    case "idle":
      return hook?.state === "asking" && hook.kind !== "permission" ? "asking" : "waiting";
    default:
      return "running";
  }
}
function stoppedAsking(hook) {
  if (hook.state !== "asking") return false;
  return hook.kind !== "permission" || (hook.transcriptMtimeMs ?? 0) < hook.timestampMs + 1e3;
}
function buildDesktopItems(live, hooks, records, nowMs) {
  const hookBySession = newestBy(hooks, (h) => h.sessionId, (h) => h.timestampMs);
  const recordById = new Map(records.map((r) => [r.sessionId, r]));
  const liveDesktop = newestBy(
    live.filter((s) => s.entrypoint === "claude-desktop" && s.hostSessionId),
    (s) => s.hostSessionId,
    (s) => s.startedAt
  );
  const items = [];
  for (const [id, session] of liveDesktop) {
    const record = recordById.get(id);
    if (!record?.isArchived) {
      items.push(toItem(
        id,
        record?.title || session.name || path3.basename(session.cwd),
        resolveState(session.status, hookBySession.get(session.sessionId)),
        record?.projectFolder
      ));
    }
  }
  const runningAnywhere = new Set(live.map((s) => s.sessionId));
  for (const record of records) {
    const hook = record.cliSessionId ? hookBySession.get(record.cliSessionId) : void 0;
    if (hook && stoppedAsking(hook) && nowMs - hook.timestampMs < STOPPED_ASKING_MS && !record.isArchived && !liveDesktop.has(record.sessionId) && !runningAnywhere.has(hook.sessionId)) {
      items.push(toItem(record.sessionId, record.title || path3.basename(record.cwd), "asking", record.projectFolder));
    }
  }
  return numberFolderNames(items, recordById);
}
function numberFolderNames(items, recordById) {
  const createdAt = (item) => recordById.get(item.id)?.createdAt ?? 0;
  const counts = /* @__PURE__ */ new Map();
  const names = /* @__PURE__ */ new Map();
  for (const { id, title } of items.filter((item) => recordById.get(item.id)?.namedByFolder).sort((a, b) => createdAt(a) - createdAt(b) || a.id.localeCompare(b.id))) {
    const count = (counts.get(title) ?? 0) + 1;
    counts.set(title, count);
    if (count > 1) names.set(id, `${title} ${count}`);
  }
  return items.map((item) => {
    const name = names.get(item.id);
    return name ? { ...item, title: name, displayName: name } : item;
  });
}
function toItem(id, title, claudeState, projectFolder) {
  return {
    id,
    source: "desktop",
    title,
    displayName: title,
    claudeState,
    workstreamName: null,
    ...projectFolder && { projectFolder }
  };
}
function newestBy(list, key, time) {
  const newest = /* @__PURE__ */ new Map();
  for (const item of list) {
    const current = newest.get(key(item));
    if (!current || time(item) > time(current)) {
      newest.set(key(item), item);
    }
  }
  return newest;
}

// src/services/DesktopSessionClient.ts
var PROJECT_PLACEHOLDER = "Local session (from a project)";
var DesktopSessionClient = class {
  constructor(homeDir = os2.homedir(), isAlive = pidIsAlive) {
    this.isAlive = isAlive;
    // There are over 100 records and they rarely change, so parse each only when it does
    this.recordCache = /* @__PURE__ */ new Map();
    /** The thread that opened each session, by the session's Claude Code id. It never changes. */
    this.threadIds = /* @__PURE__ */ new Map();
    this.sessionsDir = path4.join(homeDir, ".claude", "sessions");
    this.statesDir = path4.join(homeDir, ".claude-states");
    this.recordsDir = path4.join(homeDir, "Library", "Application Support", "Claude", "claude-code-sessions");
    this.transcriptsDir = path4.join(homeDir, ".claude", "projects");
  }
  async getSessions(nowMs = Date.now()) {
    const [live, hooks, records] = await Promise.all([this.readLive(), this.readHooks(), this.readRecords()]);
    const items = buildDesktopItems(live, hooks, records, nowMs);
    const recordById = new Map(records.map((record) => [record.sessionId, record]));
    return Promise.all(items.map(async (item) => {
      const threadId = item.projectFolder ? await this.threadOf(recordById.get(item.id)) : void 0;
      return threadId ? { ...item, threadId } : item;
    }));
  }
  /** A thread opens a session with a message that gives its own id, near the start of the session's transcript */
  async threadOf(record) {
    if (!record?.cliSessionId) return void 0;
    const known = this.threadIds.get(record.cliSessionId);
    if (known) return known;
    const folder = record.cwd.replace(/[^a-zA-Z0-9]/g, "-");
    const start = await readStart(path4.join(this.transcriptsDir, folder, `${record.cliSessionId}.jsonl`));
    const id = start.match(/<relay from=\\"coordinator\\" session=\\"session_(\w+)\\"/)?.[1];
    if (!id) return void 0;
    const threadId = `rcw-${id.toLowerCase()}`;
    this.threadIds.set(record.cliSessionId, threadId);
    return threadId;
  }
  async readLive() {
    const files = await readJsonFiles(await listJson(this.sessionsDir));
    return files.flatMap((json) => {
      const pid = json.pid;
      const sessionId = text(json.sessionId);
      if (typeof pid !== "number" || !sessionId || !this.isAlive(pid)) return [];
      return [{
        pid,
        sessionId,
        hostSessionId: text(json.hostSessionId),
        entrypoint: text(json.entrypoint) ?? "",
        cwd: text(json.cwd) ?? "",
        name: text(json.name),
        status: text(json.status),
        startedAt: typeof json.startedAt === "number" ? json.startedAt : 0
      }];
    });
  }
  async readHooks() {
    const files = await readJsonFiles(await listJson(this.statesDir));
    const hooks = await Promise.all(files.map(async (json) => {
      const state = text(json.state);
      const sessionId = text(json.session_id);
      if (!state || !sessionId || typeof json.timestamp !== "number") return null;
      const transcript = text(json.transcript_path);
      return {
        state,
        sessionId,
        timestampMs: json.timestamp * 1e3,
        kind: text(json.prompt?.kind),
        transcriptMtimeMs: transcript ? await modifiedAt(transcript) : void 0
      };
    }));
    return hooks.filter((h) => h !== null);
  }
  async readRecords() {
    const files = (await listJson(this.recordsDir, true)).filter((f) => path4.basename(f).startsWith("local_"));
    const next = /* @__PURE__ */ new Map();
    await Promise.all(files.map(async (file) => {
      const mtimeMs = await modifiedAt(file);
      if (mtimeMs === void 0) return;
      const cached = this.recordCache.get(file);
      next.set(file, cached?.mtimeMs === mtimeMs ? cached : { mtimeMs, record: toRecord(await readJson(file)) });
    }));
    this.recordCache = next;
    return [...next.values()].flatMap((entry) => entry.record ?? []);
  }
};
function toRecord(json) {
  const sessionId = text(json?.sessionId);
  if (!json || !sessionId) return null;
  const spawn2 = json.remoteControlSpawn;
  const projectFolder = spawn2?.projectThreadChild === true ? text(spawn2.folder) : void 0;
  const title = text(json.title);
  const namedByFolder = projectFolder !== void 0 && title === PROJECT_PLACEHOLDER;
  return {
    sessionId,
    cliSessionId: text(json.cliSessionId),
    title: namedByFolder ? workFolder(json, projectFolder) : title,
    cwd: text(json.cwd) ?? "",
    isArchived: json.isArchived === true,
    projectFolder,
    namedByFolder,
    createdAt: typeof json.createdAt === "number" ? json.createdAt : void 0
  };
}
function workFolder(json, projectFolder) {
  const moved = Array.isArray(json.shellFolders) ? text(json.shellFolders.at(-1)) : void 0;
  return path4.basename(moved ?? projectFolder);
}
function text(value) {
  return typeof value === "string" && value !== "" ? value : void 0;
}
async function listJson(dir, recursive = false) {
  try {
    const names = await fs3.readdir(dir, { recursive });
    return names.filter((name) => name.endsWith(".json")).map((name) => path4.join(dir, name));
  } catch {
    return [];
  }
}
async function readJsonFiles(files) {
  return (await Promise.all(files.map(readJson))).filter((json) => json !== null);
}
async function readJson(file) {
  try {
    const json = JSON.parse(await fs3.readFile(file, "utf-8"));
    return typeof json === "object" && json !== null ? json : null;
  } catch {
    return null;
  }
}
async function readStart(file) {
  let handle;
  try {
    handle = await fs3.open(file, "r");
    const { buffer, bytesRead } = await handle.read(Buffer.alloc(64 * 1024), 0, 64 * 1024, 0);
    return buffer.toString("utf8", 0, bytesRead);
  } catch {
    return "";
  } finally {
    await handle?.close();
  }
}
async function modifiedAt(file) {
  try {
    return (await fs3.stat(file)).mtimeMs;
  } catch {
    return void 0;
  }
}
function pidIsAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err.code === "EPERM";
  }
}

// src/services/openDesktopSession.ts
var import_node_child_process = require("node:child_process");
var import_node_util = require("node:util");
var DESKTOP_ID = /^local_[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
var openUrl = (url) => (0, import_node_util.promisify)(import_node_child_process.execFile)("/usr/bin/open", [url]);
async function openDesktopSession(id, open4 = openUrl) {
  if (!DESKTOP_ID.test(id)) {
    throw new Error(`Not a desktop session id: ${id}`);
  }
  await open4(`claude://code/continue?session=${id}`);
}

// src/services/OpenAiSessionClient.ts
var import_node_child_process4 = require("node:child_process");
var fs5 = __toESM(require("node:fs/promises"));
var os3 = __toESM(require("node:os"));
var path5 = __toESM(require("node:path"));
var import_node_util4 = require("node:util");

// src/services/appDatabase.ts
var import_node_child_process2 = require("node:child_process");
var fs4 = __toESM(require("node:fs/promises"));
var import_node_util2 = require("node:util");
var RETRY_MS = 5e3;
var MAX_FAILURES = 3;
var CachedRead = class {
  constructor(databases, read, empty) {
    this.databases = databases;
    this.read = read;
    this.empty = empty;
    /** Which state of the files `data` came from */
    this.version = "";
    this.failures = 0;
    this.retryAtMs = 0;
    this.data = empty;
  }
  async get(nowMs) {
    const version = (await Promise.all(this.databases.flatMap((db) => [db, `${db}-wal`]).map(stamp))).join();
    if (this.version === version || nowMs < this.retryAtMs) return this.data;
    try {
      this.data = await this.read(nowMs);
      this.version = version;
      this.failures = 0;
      this.retryAtMs = 0;
    } catch {
      if (++this.failures > MAX_FAILURES) {
        this.data = this.empty;
        this.version = "";
      }
      this.retryAtMs = nowMs + RETRY_MS;
    }
    return this.data;
  }
};
async function query(db, sql) {
  try {
    return await run(db, "mode=ro", sql);
  } catch (err) {
    if (!/unable to open database file/.test(String(err)) || await stamp(`${db}-wal`) !== "-") throw err;
    return run(db, "immutable=1", sql);
  }
}
async function run(db, mode, sql) {
  const { stdout } = await (0, import_node_util2.promisify)(import_node_child_process2.execFile)(
    "/usr/bin/sqlite3",
    ["-readonly", "-cmd", ".timeout 500", `file:${encodeURI(db).replace(/[?#]/g, encodeURIComponent)}?${mode}`, sql],
    { timeout: 1500, maxBuffer: 16 * 1024 * 1024 }
  );
  return JSON.parse(stdout);
}
async function stamp(file) {
  try {
    const { mtimeMs, size } = await fs4.stat(file);
    return `${mtimeMs}:${size}`;
  } catch {
    return "-";
  }
}

// src/services/openaiSessions.ts
var HOUR = 60 * 60 * 1e3;
var RECENT_MS = HOUR;
var UNLISTED_MS = 10 * 60 * 1e3;
var ENTRY_LIFE_MS = 4 * HOUR;
var LONGEST_TURN_MS = 24 * HOUR;
function buildOpenAiItems({ records, activeThreads, startedChats }, asking, appRunning, nowMs) {
  const recordById = new Map(records.map((record) => [record.id, record]));
  const items = /* @__PURE__ */ new Map();
  const add = (id, kind, claudeState) => {
    const title = recordById.get(id)?.title || (kind === "chatgpt" ? "New chat" : "New thread");
    items.set(id, { id, source: "openai", openai: kind, title, displayName: title, claudeState, workstreamName: null });
  };
  for (const record of records) {
    if (nowMs - record.updatedMs < RECENT_MS) add(record.id, record.kind, "waiting");
  }
  if (appRunning) {
    for (const { id, expiresMs } of startedChats) {
      const startedMs = expiresMs - ENTRY_LIFE_MS;
      const record = recordById.get(id);
      const finished = (record?.updatedMs ?? 0) >= startedMs;
      const longestMs = record ? RECENT_MS : UNLISTED_MS;
      if (!finished && nowMs - startedMs < longestMs && startedMs < nowMs + 6e4) add(id, "chatgpt", "working");
    }
    for (const { id, sinceMs } of activeThreads) {
      if (nowMs - sinceMs < LONGEST_TURN_MS) add(id, "codex", asking.has(id) ? "asking" : "working");
    }
  }
  return [...items.values()];
}
var PERMISSION = /\btools\.\w*request_permissions\s*\(/;
var QUESTION = /\btools\.\w*request_user_input\s*\(/;
function isAskingUser(log) {
  const open4 = /* @__PURE__ */ new Map();
  let autoReview = false;
  for (const line of log.split("\n")) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    const payload = entry?.payload;
    if (!payload) continue;
    if (entry.type === "turn_context") {
      autoReview = payload.approvals_reviewer === "auto_review";
    } else if (entry.type === "event_msg" && payload.type === "task_started") {
      open4.clear();
    } else if (entry.type === "response_item" && /_call$/.test(String(payload.type))) {
      const name = String(payload.name);
      const input = String(payload.input ?? "");
      if (name.endsWith("request_user_input") || QUESTION.test(input)) open4.set(payload.call_id, "question");
      else if (name.endsWith("request_permissions") || PERMISSION.test(input)) open4.set(payload.call_id, "permission");
    } else if (entry.type === "response_item" && /_call_output$/.test(String(payload.type))) {
      open4.delete(payload.call_id);
    }
  }
  return [...open4.values()].some((kind) => kind === "question" || !autoReview);
}

// src/services/openOpenAiSession.ts
var import_node_child_process3 = require("node:child_process");
var import_node_util3 = require("node:util");
var OPENAI_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
async function openOpenAiSession(id, kind, open4 = (args) => (0, import_node_util3.promisify)(import_node_child_process3.execFile)("/usr/bin/open", args)) {
  if (!OPENAI_ID.test(id)) {
    throw new Error(`Not a ChatGPT or Codex id: ${id}`);
  }
  await open4(kind === "chatgpt" ? ["-b", "com.openai.codex", `https://chatgpt.com/c/${id}`] : [`codex://threads/${id}`]);
}

// src/services/OpenAiSessionClient.ts
var EMPTY = { records: [], activeThreads: [], startedChats: [] };
var LOG_TAIL_BYTES = 512 * 1024;
var STARTED_SQL = `select json_group_array(json_object('id', json_extract(entry.key, '$[1]'), 'expiresMs', json_extract(entry.value, '$.expiresAtMs')))
  from settings, json_each(settings.value) entry where settings.key = 'chatgpt-conversation-resume-tokens-v1'`;
var OpenAiSessionClient = class {
  constructor(homeDir = os3.homedir(), appIsRunning = chatGptIsRunning) {
    this.appIsRunning = appIsRunning;
    this.logs = /* @__PURE__ */ new Map();
    this.dir = path5.join(homeDir, ".codex");
    this.catalogDb = path5.join(this.dir, "sqlite", "codex.db");
    this.settingsDb = path5.join(this.dir, ".codex-global-state.sqlite");
    this.data = new CachedRead([this.catalogDb, this.settingsDb], (nowMs) => this.queryData(nowMs), EMPTY);
  }
  async getSessions(nowMs = Date.now()) {
    const data = await this.data.get(nowMs);
    const mayBeBusy = buildOpenAiItems(data, /* @__PURE__ */ new Set(), true, nowMs).some((item) => item.claudeState === "working");
    const running = mayBeBusy && await this.appIsRunning();
    const asking = running ? await this.readAsking(data.activeThreads.map((thread) => thread.id)) : /* @__PURE__ */ new Set();
    return buildOpenAiItems(data, asking, running, nowMs);
  }
  async queryData(nowMs) {
    const startedChats = (await query(this.settingsDb, STARTED_SQL)).filter((chat) => OPENAI_ID.test(chat.id) && typeof chat.expiresMs === "number");
    const ids = startedChats.map((chat) => `'${chat.id}'`).join();
    const [records, activeThreads] = await Promise.all([
      query(this.catalogDb, `select json_group_array(json_object('id', thread_id, 'title', display_title, 'deleted', missing_candidate,
        'kind', iif(source_kind = 'chatgpt', 'chatgpt', 'codex'), 'updatedMs', source_updated_at * 1000))
        from local_thread_catalog where source_updated_at > ${Math.floor(nowMs / 1e3) - 3600}
        or thread_id in (${ids}) or thread_id in (select thread_id from active_chat_turns)`),
      query(this.catalogDb, `select json_group_array(json_object('id', thread_id, 'sinceMs', observed_at_ms)) from active_chat_turns`)
    ]);
    const deleted = new Set(records.filter((record) => record.deleted).map((record) => record.id));
    return {
      records: records.filter((record) => !record.deleted),
      activeThreads,
      // A deleted chat can leave its entry behind
      startedChats: startedChats.filter((chat) => !deleted.has(chat.id))
    };
  }
  async readAsking(ids) {
    const next = /* @__PURE__ */ new Map();
    await Promise.all(ids.filter((id) => OPENAI_ID.test(id)).map(async (id) => {
      try {
        const known = this.logs.get(id);
        const file = known?.file ?? (await query(
          path5.join(this.dir, "state_5.sqlite"),
          `select json_group_array(rollout_path) from threads where id = '${id}'`
        ))[0];
        const { size } = await fs5.stat(file);
        next.set(id, known?.size === size ? known : { file, size, asking: isAskingUser(await readEnd(file, size)) });
      } catch {
      }
    }));
    this.logs = next;
    return new Set([...next].filter(([, log]) => log.asking).map(([id]) => id));
  }
};
async function readEnd(file, size) {
  const start = Math.max(0, size - LOG_TAIL_BYTES);
  const handle = await fs5.open(file);
  try {
    const { buffer, bytesRead } = await handle.read(Buffer.alloc(size - start), 0, size - start, start);
    return buffer.toString("utf-8", 0, bytesRead);
  } finally {
    await handle.close();
  }
}
async function chatGptIsRunning() {
  try {
    await (0, import_node_util4.promisify)(import_node_child_process4.execFile)("/usr/bin/pgrep", ["-x", "ChatGPT"]);
    return true;
  } catch {
    return false;
  }
}

// src/services/WindowStateManager.ts
var STATE_PRIORITY = {
  asking: 5,
  // Claude asked a question - highest priority
  waiting: 4,
  // At prompt, ready for input
  running: 3,
  // Claude detected but state unknown
  working: 2,
  // Claude processing - busy
  notRunning: 1
  // No Claude process - lowest priority
};
var WindowStateManager = class {
  constructor(client = new ThemePickerClient(), desktop = new DesktopSessionClient(), openDesktop = openDesktopSession, openAi = new OpenAiSessionClient(), openOpenAi = openOpenAiSession) {
    this.client = client;
    this.desktop = desktop;
    this.openDesktop = openDesktop;
    this.openAi = openAi;
    this.openOpenAi = openOpenAi;
    this.pollInterval = null;
    this.lastWindowsJson = "";
    this.listeners = /* @__PURE__ */ new Set();
    this.currentWindows = [];
    this.pollInFlight = false;
    // Track when windows transition from "working" to another state
    // Key: window ID, Value: timestamp (ms) when it left "working" state
    this.finishedWorkingAt = /* @__PURE__ */ new Map();
    // Track previous state for each window to detect transitions
    this.previousStates = /* @__PURE__ */ new Map();
  }
  /**
   * Start polling for window state changes
   */
  start(intervalMs = 1e3) {
    if (this.pollInterval) {
      return;
    }
    this.poll();
    this.pollInterval = setInterval(() => {
      this.poll();
    }, intervalMs);
  }
  /**
   * Stop polling
   */
  stop() {
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
      this.pollInterval = null;
    }
  }
  /**
   * Add a listener for state changes
   */
  addListener(listener) {
    this.listeners.add(listener);
  }
  /**
   * Remove a listener
   */
  removeListener(listener) {
    this.listeners.delete(listener);
  }
  /**
   * Get current windows sorted by priority
   */
  getWindows() {
    return this.sortWindowsByPriority([...this.currentWindows]);
  }
  /**
   * Get a specific window by ID
   */
  getWindow(windowId) {
    return this.currentWindows.find((w) => w.id === windowId);
  }
  /**
   * Focus a Ghostty window, or open a session in the Claude or ChatGPT app
   */
  async focusWindow(windowId) {
    const window = this.getWindow(windowId);
    if (window?.source === "desktop") {
      return this.openDesktop(windowId);
    }
    if (window?.source === "openai") {
      return this.openOpenAi(windowId, window.openai);
    }
    await this.client.focusWindow(windowId);
  }
  /**
   * Launch a new Ghostty window with a random theme
   */
  async launchRandom() {
    return this.client.launchRandom();
  }
  /**
   * Check if API is available
   */
  async isAvailable() {
    return this.client.isAvailable();
  }
  /**
   * Get all configured workstreams
   */
  async getWorkstreams() {
    return this.client.getWorkstreams();
  }
  /**
   * Launch a workstream by ID
   */
  async launchWorkstream(id) {
    return this.client.launchWorkstream(id);
  }
  /**
   * Open the Quick Launch panel on the Mac
   */
  async openQuickLaunch() {
    return this.client.openQuickLaunch();
  }
  /**
   * Sort windows by Claude state priority
   * Priority: asking > waiting > running > working > notRunning
   * Secondary: within same state, most recently finished working first
   */
  sortWindowsByPriority(windows) {
    return windows.sort((a, b) => {
      const priorityA = STATE_PRIORITY[a.claudeState];
      const priorityB = STATE_PRIORITY[b.claudeState];
      if (priorityA !== priorityB) {
        return priorityB - priorityA;
      }
      const finishedA = this.finishedWorkingAt.get(a.id) ?? 0;
      const finishedB = this.finishedWorkingAt.get(b.id) ?? 0;
      if (finishedA !== finishedB) {
        return finishedB - finishedA;
      }
      return a.id.localeCompare(b.id);
    });
  }
  /**
   * Track state transitions to detect when windows finish working
   */
  trackStateTransitions(windows) {
    const now = Date.now();
    for (const window of windows) {
      const prevState = this.previousStates.get(window.id);
      const currentState = window.claudeState;
      if (prevState === "working" && currentState !== "working") {
        this.finishedWorkingAt.set(window.id, now);
      }
      this.previousStates.set(window.id, currentState);
    }
    const currentIds = new Set(windows.map((w) => w.id));
    for (const id of this.previousStates.keys()) {
      if (!currentIds.has(id)) {
        this.previousStates.delete(id);
        this.finishedWorkingAt.delete(id);
      }
    }
  }
  /**
   * Read every source and notify listeners if anything shown has changed.
   * A source that fails (e.g. GhosttyThemePicker is closed) counts as empty, leaving the others.
   */
  async poll() {
    if (this.pollInFlight) {
      return;
    }
    this.pollInFlight = true;
    try {
      const results = await Promise.allSettled([this.client.getWindows(), this.desktop.getSessions(), this.openAi.getSessions()]);
      this.update(results.flatMap((result) => result.status === "fulfilled" ? result.value : []));
    } finally {
      this.pollInFlight = false;
    }
  }
  update(windows) {
    this.trackStateTransitions(windows);
    const sortedWindows = this.sortWindowsByPriority(windows);
    const fingerprint = sortedWindows.map(
      (w) => `${w.id}|${w.claudeState}|${w.displayName || ""}|${w.title || ""}|${w.workstreamName || ""}`
    ).join("\n");
    if (fingerprint === this.lastWindowsJson) {
      return;
    }
    this.lastWindowsJson = fingerprint;
    this.currentWindows = sortedWindows;
    for (const listener of this.listeners) {
      try {
        listener({ windows: sortedWindows, hasChanges: true });
      } catch (err) {
        console.error("Error in state change listener:", err);
      }
    }
  }
};

// src/services/svgText.ts
function svgText(y, size, content, fill = "#FFFFFF", x = 72) {
  return `<text x="${x}" y="${y}" font-family="Helvetica, Arial" font-size="${size}" font-weight="bold" fill="${fill}" text-anchor="middle">${escapeXml(content)}</text>`;
}
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/services/buttonLabel.ts
var MAX_LINE = 11;
function splitTitle(title) {
  const letters = [...title].filter((letter) => !/^[\p{Cc}\p{Cs}]$/u.test(letter));
  if (letters.length <= MAX_LINE) return letters.length > 0 ? [letters.join("")] : [];
  const middle = Math.floor(letters.length / 2);
  const breaks = letters.map((letter, index) => ({ letter, index })).filter(({ letter, index }) => (letter === " " || letter === "-") && index > 0 && index < letters.length - 1).sort((a, b) => Math.abs(a.index - middle) - Math.abs(b.index - middle));
  const end = breaks[0] ? breaks[0].index + 1 : middle;
  return [letters.slice(0, end), letters.slice(end)].map((line) => {
    const text2 = line.join("").trim();
    const trimmed = [...text2];
    if (trimmed.length <= MAX_LINE) return text2;
    const number = text2.match(/ \d{1,2}$/)?.[0] ?? "";
    return `${trimmed.slice(0, MAX_LINE - 1 - number.length).join("")}\u2026${number}`;
  });
}
function labelImage(svg, title, extra = "") {
  const name = splitTitle(title).map((line, index) => {
    const y = 32 + index * 26;
    return `${svgText(y + 1.5, 22, line, "#1F2937", 73.5)}
${svgText(y, 22, line)}`;
  }).join("\n");
  const label = [name, extra].filter(Boolean).join("\n");
  return `data:image/svg+xml,${encodeURIComponent(label ? svg.replace(/<\/svg>\s*$/, `${label}
</svg>`) : svg)}`;
}

// src/services/keyOrder.ts
function numberKeys(keys) {
  const last = Number.MAX_SAFE_INTEGER;
  const inOrder = [...keys].sort(([, a], [, b]) => (a.row ?? last) - (b.row ?? last) || (a.column ?? last) - (b.column ?? last));
  const counts = /* @__PURE__ */ new Map();
  return new Map(inOrder.map(([id, { device }]) => {
    const number = counts.get(device) ?? 0;
    counts.set(device, number + 1);
    return [id, number];
  }));
}

// src/services/appLogos.ts
var fs6 = __toESM(require("node:fs"));
var zlib = __toESM(require("node:zlib"));
var OPENAI_FILE = "/Applications/ChatGPT.app/Contents/Resources/chatgptTemplate@2x.png";
var CLAUDE_FILE = "/Applications/Claude.app/Contents/Resources/TrayIconTemplate@3x.png";
var CODEX_FILE = "/Applications/ChatGPT.app/Contents/Resources/icon-codex-dark-color.png";
var loaded = /* @__PURE__ */ new Map();
var openAiLogo = () => appLogo(OPENAI_FILE, recolor);
var claudeLogo = () => appLogo(CLAUDE_FILE, recolor);
var codexLogo = () => appLogo(CODEX_FILE, (png) => cutOutCodex(png, 88));
function appLogo(file, prepare) {
  let logo = loaded.get(file);
  if (logo === void 0) {
    logo = null;
    try {
      const images = prepare(fs6.readFileSync(file));
      if (images) logo = { white: address(images.white), dark: address(images.dark) };
    } catch {
    }
    loaded.set(file, logo);
  }
  return logo;
}
function recolor(dark) {
  const white = whiten(dark);
  return white && { white, dark };
}
function drawLogo(logo, x, y, size) {
  const image = (href, offset) => `<image x="${x + offset}" y="${y + offset}" width="${size}" height="${size}" xlink:href="${href}" xmlns:xlink="http://www.w3.org/1999/xlink"/>`;
  return `${image(logo.dark, 1.5)}
${image(logo.white, 0)}`;
}
function openAiBadge(kind, logo, large = false) {
  const label = (text2, x) => `${svgText(132.5, 13, text2, "#1F2937", x + 1.5)}
${svgText(131, 13, text2, "#FFFFFF", x)}`;
  if (!logo) return kind === "codex" ? label("Codex", 28) : label("GPT", 24);
  return large ? drawLogo(logo, 50, 84, 44) : drawLogo(logo, 9, 105, 30);
}
var MASCOT = "M8 0h52v8h8v8h-8v8h-2v8h-6v-8h-4v8h-6v-8H26v8h-6v-8h-4v8h-6v-8h-2v-8H0V8h8z M20 4h4v6h-4z M44 4h4v6h-4z";
function claudeCodeBadge(state) {
  if (state === "waiting" || state === "notRunning") return "";
  const mascot = (fill, x, y) => `<path class="mascot" d="${MASCOT}" fill="${fill}" fill-rule="evenodd" transform="translate(${x} ${y}) scale(0.5)"/>`;
  return `${mascot("#1F2937", 9.5, 115.5)}
${mascot("#FFFFFF", 8, 114)}`;
}
function startBadge(app, logo) {
  if (app === "claude") return `<path class="mascot" d="${MASCOT}" fill="#FFFFFF" fill-rule="evenodd" transform="translate(38 80)"/>`;
  return logo && app !== "ghostty" ? drawLogo(logo, 48, 70, 48) : "";
}
function whiten(png) {
  const image = decode(png);
  return image && encode(image.width, image.height, WHITE, (at) => image.rgba[at * 4 + 3]);
}
function cutOutCodex(png, size) {
  const image = decode(png);
  if (!image) return null;
  const { width, height, rgba } = image;
  const ramp = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));
  const colored = (x, y) => {
    const at = (y * width + x) * 4;
    return ramp(rgba[at + 2] - Math.min(rgba[at], rgba[at + 1]), 30, 60) * (rgba[at + 3] / 255);
  };
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (colored(x, y) <= 0.5) continue;
      [left, top, right, bottom] = [Math.min(left, x), Math.min(top, y), Math.max(right, x), Math.max(bottom, y)];
    }
  }
  if (right < 0) return null;
  const step = Math.max(right - left + 1, bottom - top + 1) / size;
  const alpha = new Uint8Array(size * size);
  for (let at = 0; at < alpha.length; at++) {
    const [column, row] = [at % size, Math.floor(at / size)];
    let [sum, count] = [0, 0];
    for (let y = Math.floor(top + row * step); y < top + (row + 1) * step; y++) {
      for (let x = Math.floor(left + column * step); x < left + (column + 1) * step; x++) {
        count++;
        if (x < width && y < height) sum += colored(x, y);
      }
    }
    alpha[at] = Math.round(255 * sum / count);
  }
  return { white: encode(size, size, WHITE, (at) => alpha[at]), dark: encode(size, size, DARK, (at) => alpha[at]) };
}
var WHITE = [255, 255, 255];
var DARK = [31, 41, 55];
function decode(png) {
  try {
    if (png.toString("latin1", 1, 4) !== "PNG") return null;
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    if (png[24] !== 8 || png[25] !== 6 || png[28] !== 0) return null;
    const parts = [];
    for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12) {
      if (png.toString("latin1", at + 4, at + 8) === "IDAT") parts.push(png.subarray(at + 8, at + 8 + png.readUInt32BE(at)));
    }
    const raw = zlib.inflateSync(Buffer.concat(parts));
    const stride = width * 4;
    const rgba = Buffer.alloc(stride * height);
    for (let row = 0; row < height; row++) {
      const from = row * (stride + 1);
      const to = row * stride;
      for (let i = 0; i < stride; i++) {
        const left = i >= 4 ? rgba[to + i - 4] : 0;
        const up = row > 0 ? rgba[to + i - stride] : 0;
        const upLeft = row > 0 && i >= 4 ? rgba[to + i - stride - 4] : 0;
        let add;
        switch (raw[from]) {
          case 0:
            add = 0;
            break;
          case 1:
            add = left;
            break;
          case 2:
            add = up;
            break;
          case 3:
            add = left + up >> 1;
            break;
          case 4:
            add = paeth(left, up, upLeft);
            break;
          default:
            return null;
        }
        rgba[to + i] = raw[from + 1 + i] + add & 255;
      }
    }
    return { width, height, rgba };
  } catch {
    return null;
  }
}
function encode(width, height, color, alpha) {
  const rows = Buffer.alloc((width * 4 + 1) * height);
  for (let at = 0; at < width * height; at++) {
    rows.set([...color, alpha(at)], at * 4 + Math.floor(at / width) + 1);
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(rows)), chunk("IEND", Buffer.alloc(0))]);
}
function paeth(left, up, upLeft) {
  const estimate = left + up - upLeft;
  const a = Math.abs(estimate - left);
  const b = Math.abs(estimate - up);
  const c = Math.abs(estimate - upLeft);
  return a <= b && a <= c ? left : b <= c ? up : upLeft;
}
function chunk(type, data) {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "latin1");
  data.copy(out, 8);
  out.writeUInt32BE(zlib.crc32(out.subarray(4, data.length + 8)), data.length + 8);
  return out;
}
function address(png) {
  return `data:image/png;base64,${png.toString("base64")}`;
}

// src/services/startSession.ts
var fs7 = __toESM(require("node:fs"));

// src/services/project.ts
function summarizeProject(items, project) {
  const belongs = ({ id, projectFolder }) => typeof project === "string" ? projectFolder !== void 0 && trimSlash(projectFolder) === trimSlash(project) : project.has(id);
  const sessions = items.filter(belongs).sort((a, b) => STATE_PRIORITY[b.claudeState] - STATE_PRIORITY[a.claudeState] || a.id.localeCompare(b.id));
  const top = sessions[0];
  return {
    state: top?.claudeState ?? null,
    count: sessions.length,
    askingId: top?.claudeState === "asking" ? top.id : null
  };
}
function isNewButton({ name, folder, url }) {
  return name === void 0 && folder === void 0 && url === void 0;
}
function projectId(address2) {
  return address2?.trim().match(/^https:\/\/claude\.ai\/code\/project\/(chan_\w{6,120})(?:[/?#]|$)/)?.[1];
}
function chatGptProjectId(address2) {
  return address2?.trim().match(/^https:\/\/chatgpt\.com\/g\/(g-p-[0-9a-f]{32})(?:[-/?#]|$)/)?.[1];
}
async function openProject(address2, open4 = openUrl) {
  const id = projectId(address2);
  if (!id) {
    throw new Error("Not a Claude project address");
  }
  await open4(`claude://code/project/${id}`);
}
var COLOURS = {
  asking: "#EF4444",
  waiting: "#F59E0B",
  running: "#10B981",
  working: "#3B82F6",
  notRunning: "#6B7280",
  none: "#6B7280"
};
var MAX_NAME = 11;
function projectImage(name, { state, count }, logo = null, nothing = "none on this Mac") {
  const letters = [...name];
  const label = letters.length > MAX_NAME ? `${letters.slice(0, MAX_NAME - 1).join("")}\u2026` : name;
  const svg = `<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg" data-state="${state ?? "none"}">
<rect width="144" height="144" rx="16" fill="#1F2937"/>
${svgText(32, 22, label)}
<path class="folder" d="M34 52a6 6 0 0 1 6-6h20l8 9h36a6 6 0 0 1 6 6v41a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" fill="${COLOURS[state ?? "none"]}"/>
${logo ? count > 0 ? drawLogo(logo, 40, 68, 30) : drawLogo(logo, 56, 65, 32) : ""}
${count > 0 ? svgText(95, 34, String(count), "#FFFFFF", logo ? 89 : 72) : ""}
${state ? svgText(132, 20, state) : svgText(131, 15, nothing, "#D1D5DB")}
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
function trimSlash(folder) {
  return folder.replace(/\/+$/, "");
}

// src/services/startSession.ts
var LINKS = {
  claude: "claude://code/new",
  claudeChat: "claude://claude.ai/new?surface=chat",
  chatgpt: "codex://threads/new?mode=chat",
  codex: "codex://threads/new?mode=codex"
};
function availableApps(ghostty, installed = fs7.existsSync) {
  const apps = [];
  if (installed("/Applications/Claude.app")) apps.push("claude", "claudeChat");
  if (installed("/Applications/ChatGPT.app")) apps.push("chatgpt", "codex");
  if (ghostty) apps.push("ghostty");
  return apps;
}
function placeChoices(buttons, sessions, pressed, apps) {
  const byIndex = [...buttons].sort((a, b) => a - b);
  const others = byIndex.filter((index) => index !== pressed);
  const empty = others.filter((index) => index >= sessions);
  const covered = others.filter((index) => index < sessions).reverse();
  const cancel = others.length >= apps.length;
  const used = [...cancel ? [] : [pressed], ...empty, ...covered].slice(0, apps.length).sort((a, b) => a - b);
  const choices = new Map(used.map((index, i) => [index, apps[i]]));
  return cancel ? choices.set(pressed, "cancel") : choices;
}
async function openNewSession(app, open4 = openUrl) {
  await open4(LINKS[app]);
}
async function startInProject({ url, folder }, localId, open4 = openUrl) {
  const chatGptId = chatGptProjectId(url);
  if (chatGptId) {
    const id = await localId(chatGptId);
    await open4(id ? `${LINKS.chatgpt}&projectId=${encodeURIComponent(id)}` : `https://chatgpt.com/g/${chatGptId}/project`);
  } else if (folder) {
    await open4(`${LINKS.claude}?folder=${encodeURIComponent(folder)}`);
  } else {
    await openProject(url, open4);
  }
}

// src/actions/GhosttyWindowAction.ts
var keyPlaces = /* @__PURE__ */ new Map();
var buttonAssignments = /* @__PURE__ */ new Map();
var activeActions = /* @__PURE__ */ new Map();
var stateManager = null;
var lastRenderedState = /* @__PURE__ */ new Map();
var STATE_IMAGES = {
  asking: "images/asking",
  waiting: "images/waiting",
  working: "images/working",
  running: "images/running",
  notRunning: "images/not-running",
  new: "images/new",
  start: "images/start",
  startGhostty: "images/start-ghostty",
  cancel: "images/cancel",
  workstream: "images/workstream",
  search: "images/search"
};
var menuActive = false;
var cachedWorkstreams = [];
var menuTimeout = null;
var menuItems = /* @__PURE__ */ new Map();
var keyDownTimestamps = /* @__PURE__ */ new Map();
var START_NAMES = { claude: "Claude Code", claudeChat: "Claude Chat", chatgpt: "ChatGPT", codex: "Codex", ghostty: "Ghostty" };
var LONG_PRESS_MS = 500;
var MENU_TIMEOUT_MS = 1e4;
var RENUMBER_MS = 50;
var renumberTimeout = null;
var _GhosttyWindowAction_decorators, _init, _a;
_GhosttyWindowAction_decorators = [action({ UUID: "com.chfields.ghostty-claude.window" })];
var GhosttyWindowAction = class extends (_a = SingletonAction) {
  /**
   * Called when a button appears on the Stream Deck
   */
  async onWillAppear(ev) {
    const actionInstance = ev.action;
    const actionId = actionInstance.id;
    activeActions.set(actionId, actionInstance);
    if (!stateManager) {
      stateManager = new WindowStateManager();
      stateManager.addListener((change) => {
        this.updateAllButtons(change.windows);
      });
      stateManager.start(1e3);
    }
    const { coordinates } = ev.payload;
    keyPlaces.set(actionId, { device: ev.deviceId, ...coordinates });
    this.renumber();
    await actionInstance.setTitle("");
  }
  /** Work out again which session each button shows, after one came or went */
  renumber() {
    buttonAssignments = numberKeys(keyPlaces);
    if (renumberTimeout) clearTimeout(renumberTimeout);
    renumberTimeout = setTimeout(() => {
      if (stateManager) void this.updateAllButtons(stateManager.getWindows());
    }, RENUMBER_MS);
  }
  /**
   * Called when a button disappears from the Stream Deck
   */
  async onWillDisappear(ev) {
    const actionId = ev.action.id;
    activeActions.delete(actionId);
    keyPlaces.delete(actionId);
    keyDownTimestamps.delete(actionId);
    menuItems.delete(actionId);
    lastRenderedState.delete(actionId);
    this.renumber();
    if (activeActions.size === 0 && stateManager) {
      stateManager.stop();
      stateManager = null;
    }
  }
  /**
   * Called when a button is pressed down
   */
  async onKeyDown(ev) {
    const actionInstance = ev.action;
    const actionId = actionInstance.id;
    const buttonIndex = buttonAssignments.get(actionId);
    if (buttonIndex === void 0 || !stateManager) {
      return;
    }
    if (menuActive) {
      keyDownTimestamps.set(actionId, Date.now());
      return;
    }
    const windows = stateManager.getWindows();
    if (buttonIndex < windows.length) {
      const window = windows[buttonIndex];
      try {
        await stateManager.focusWindow(window.id);
        lastRenderedState.delete(actionId);
        await this.draw(actionInstance, this.stateImage(window), "...", window);
        setTimeout(async () => {
          if (stateManager) {
            await this.updateButton(actionInstance, buttonIndex, stateManager.getWindows());
          }
        }, 200);
      } catch (err) {
        console.error("Failed to focus window:", err);
        await actionInstance.showAlert();
      }
    } else {
      keyDownTimestamps.set(actionId, Date.now());
    }
  }
  /**
   * Called when a button is released
   */
  async onKeyUp(ev) {
    const actionInstance = ev.action;
    const actionId = actionInstance.id;
    const buttonIndex = buttonAssignments.get(actionId);
    const downTimestamp = keyDownTimestamps.get(actionId);
    keyDownTimestamps.delete(actionId);
    if (buttonIndex === void 0 || !stateManager) {
      return;
    }
    if (menuActive) {
      if (!downTimestamp) return;
      const assignment = menuItems.get(actionId);
      if (assignment === "search") {
        try {
          await stateManager.openQuickLaunch();
        } catch (err) {
          console.error("Failed to open Quick Launch:", err);
        }
        this.exitMenu();
      } else if (assignment && "start" in assignment) {
        this.exitMenu();
        if (assignment.start !== "cancel") await this.startSession(actionInstance, assignment.start);
      } else if (assignment) {
        try {
          lastRenderedState.delete(actionId);
          await this.draw(actionInstance, STATE_IMAGES.workstream, "...");
          await stateManager.launchWorkstream(assignment.workstream.id);
        } catch (err) {
          console.error("Failed to launch workstream:", err);
          await actionInstance.showAlert();
        }
        this.exitMenu();
      } else {
        this.exitMenu();
      }
      return;
    }
    if (!downTimestamp) {
      return;
    }
    const windows = stateManager.getWindows();
    if (buttonIndex < windows.length) {
      return;
    }
    const pressDuration = Date.now() - downTimestamp;
    if (pressDuration >= LONG_PRESS_MS) {
      await this.enterWorkstreamMode();
    } else {
      await this.offerApps(actionInstance, buttonIndex);
    }
  }
  /** Show the apps a session can be started in, or start it straight away if there is only one */
  async offerApps(pressed, pressedIndex) {
    const apps = availableApps(await stateManager?.isAvailable() ?? false);
    if (!stateManager || menuActive) return;
    if (apps.length === 0) return void await pressed.showAlert();
    if (apps.length === 1) return this.startSession(pressed, apps[0]);
    const choices = placeChoices([...buttonAssignments.values()], stateManager.getWindows().length, pressedIndex, apps);
    menuItems.clear();
    for (const [actionId, index] of buttonAssignments) {
      const start = choices.get(index);
      if (start) menuItems.set(actionId, { start });
    }
    menuActive = true;
    this.resetMenuTimeout();
    await this.renderMenu();
  }
  async startSession(button, app) {
    try {
      await (app === "ghostty" ? stateManager?.launchRandom() : openNewSession(app));
    } catch (err) {
      streamDeck.logger.error(`Could not start a session in ${app}:`, err);
      await button.showAlert();
    }
  }
  /**
   * Enter workstream mode: fetch workstreams and assign to empty buttons
   */
  async enterWorkstreamMode() {
    if (!stateManager) return;
    try {
      const allWorkstreams = await stateManager.getWorkstreams();
      const openWorkstreamNames = new Set(
        stateManager.getWindows().map((w) => w.workstreamName).filter((name) => name != null)
      );
      cachedWorkstreams = allWorkstreams.filter((ws) => !openWorkstreamNames.has(ws.name));
    } catch (err) {
      console.error("Failed to fetch workstreams:", err);
      return;
    }
    if (cachedWorkstreams.length === 0) {
      try {
        await stateManager.openQuickLaunch();
      } catch (err) {
        console.error("Failed to open Quick Launch:", err);
      }
      return;
    }
    menuActive = true;
    menuItems.clear();
    const windows = stateManager.getWindows();
    const emptyActionIds = [];
    for (const [actionId] of activeActions) {
      const idx = buttonAssignments.get(actionId);
      if (idx !== void 0 && idx >= windows.length) {
        emptyActionIds.push(actionId);
      }
    }
    emptyActionIds.sort((a, b) => {
      const idxA = buttonAssignments.get(a) ?? 0;
      const idxB = buttonAssignments.get(b) ?? 0;
      return idxA - idxB;
    });
    const needsSearchButton = cachedWorkstreams.length >= emptyActionIds.length;
    const workstreamSlots = needsSearchButton ? emptyActionIds.length - 1 : emptyActionIds.length;
    for (let i = 0; i < emptyActionIds.length; i++) {
      const actionId = emptyActionIds[i];
      if (i < workstreamSlots && i < cachedWorkstreams.length) {
        menuItems.set(actionId, { workstream: cachedWorkstreams[i] });
      } else if (needsSearchButton && i === workstreamSlots) {
        menuItems.set(actionId, "search");
      }
    }
    await this.renderMenu();
    this.resetMenuTimeout();
  }
  /**
   * Close the menu and restore normal display
   */
  exitMenu() {
    menuActive = false;
    cachedWorkstreams = [];
    menuItems.clear();
    if (menuTimeout) {
      clearTimeout(menuTimeout);
      menuTimeout = null;
    }
    if (stateManager) {
      const windows = stateManager.getWindows();
      this.updateAllButtons(windows);
    }
  }
  /**
   * Draw the menu on the buttons it uses
   */
  async renderMenu() {
    for (const [actionId, actionInstance] of activeActions) {
      const item = menuItems.get(actionId);
      if (!item) continue;
      lastRenderedState.delete(actionId);
      if (item === "search") {
        await this.draw(actionInstance, STATE_IMAGES.search, "Search");
      } else if ("workstream" in item) {
        await this.draw(actionInstance, STATE_IMAGES.workstream, item.workstream.name);
      } else if (item.start === "cancel") {
        await this.draw(actionInstance, STATE_IMAGES.cancel, "");
      } else {
        const logo = item.start === "claudeChat" ? claudeLogo() : item.start === "chatgpt" ? openAiLogo() : item.start === "codex" ? codexLogo() : null;
        const image = item.start === "ghostty" ? STATE_IMAGES.startGhostty : STATE_IMAGES.start;
        await actionInstance.setImage(labelImage(iconSvg(image), START_NAMES[item.start], startBadge(item.start, logo)));
      }
    }
  }
  /**
   * Restart the time until the menu closes by itself
   */
  resetMenuTimeout() {
    if (menuTimeout) {
      clearTimeout(menuTimeout);
    }
    menuTimeout = setTimeout(() => {
      if (menuActive) {
        this.exitMenu();
      }
    }, MENU_TIMEOUT_MS);
  }
  /**
   * Update all buttons with current window state
   */
  async updateAllButtons(windows) {
    for (const [actionId, actionInstance] of activeActions) {
      if (menuItems.has(actionId)) continue;
      const buttonIndex = buttonAssignments.get(actionId);
      if (buttonIndex !== void 0) {
        await this.updateButton(actionInstance, buttonIndex, windows);
      }
    }
  }
  /**
   * Update a single button's display
   */
  async updateButton(actionInstance, buttonIndex, windows) {
    const actionId = actionInstance.id;
    if (buttonIndex >= windows.length) {
      const stateKey2 = "empty";
      if (lastRenderedState.get(actionId) === stateKey2) return;
      lastRenderedState.set(actionId, stateKey2);
      await this.draw(actionInstance, STATE_IMAGES.new, "");
      return;
    }
    const window = windows[buttonIndex];
    const displayName = window.displayName || window.title;
    const stateKey = `${window.id}|${window.claudeState}|${displayName}`;
    if (lastRenderedState.get(actionId) === stateKey) return;
    lastRenderedState.set(actionId, stateKey);
    await this.draw(actionInstance, this.stateImage(window), displayName, window);
  }
  stateImage(window) {
    if (window.openai && window.claudeState === "waiting") return "images/waiting-plain";
    return STATE_IMAGES[window.claudeState] || STATE_IMAGES.notRunning;
  }
  /** Draw a button: its icon with a name over it, in the same font as the project button */
  async draw(actionInstance, image, title, item) {
    const badge = !item ? "" : item.openai ? openAiBadge(item.openai, item.openai === "codex" ? codexLogo() : openAiLogo(), item.claudeState === "waiting") : claudeCodeBadge(item.claudeState);
    await actionInstance.setImage(labelImage(iconSvg(image), title, badge));
  }
};
_init = __decoratorStart(_a);
GhosttyWindowAction = __decorateElement(_init, 0, "GhosttyWindowAction", _GhosttyWindowAction_decorators, GhosttyWindowAction);
__runInitializers(_init, 1, GhosttyWindowAction);
var icons = /* @__PURE__ */ new Map();
function iconSvg(image) {
  let svg = icons.get(image);
  if (svg === void 0) {
    svg = fs8.readFileSync(path6.join(__dirname, "..", `${image}.svg`), "utf-8");
    icons.set(image, svg);
  }
  return svg;
}

// src/services/openaiUsage.ts
var import_node_child_process5 = require("node:child_process");
var os4 = __toESM(require("node:os"));
var import_node_readline = require("node:readline");
var WEEK_MINS = 7 * 24 * 60;
var FIVE_HOUR_MINS = 5 * 60;
var CODEX = {
  command: "/Applications/ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex",
  args: ["app-server"]
};
function weeklyUsage(limits) {
  const find = (mins, format) => {
    const limit = [limits?.primary, limits?.secondary].find((each) => each?.windowDurationMins === mins);
    if (typeof limit?.usedPercent !== "number") return null;
    return { percent: Math.round(limit.usedPercent), resets: limit.resetsAt ? format(new Date(limit.resetsAt * 1e3)) : null };
  };
  const week = find(WEEK_MINS, (date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
  const fiveHour = find(FIVE_HOUR_MINS, (date) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s/g, " "));
  return week && { ...week, ...fiveHour && { fiveHour } };
}
function readOpenAiUsage(program = CODEX, timeoutMs = 2e4) {
  return new Promise((resolve3) => {
    const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^(OPENAI_|CODEX_)/.test(name)));
    const child = (0, import_node_child_process5.spawn)(program.command, program.args, { env, cwd: os4.tmpdir(), stdio: ["pipe", "pipe", "ignore"] });
    const finish = (usage) => {
      clearTimeout(timer);
      child.kill();
      setTimeout(() => child.kill("SIGKILL"), 2e3).unref();
      resolve3(usage);
    };
    const timer = setTimeout(() => finish(null), timeoutMs);
    const send = (message) => child.stdin.write(`${JSON.stringify(message)}
`);
    child.on("error", () => finish(null));
    child.on("exit", () => finish(null));
    child.stdin.on("error", () => finish(null));
    (0, import_node_readline.createInterface)({ input: child.stdout }).on("line", (line) => {
      let message;
      try {
        message = JSON.parse(line);
      } catch {
        return;
      }
      if (message?.id === 1) {
        send({ method: "initialized" });
        send({ id: 2, method: "account/rateLimits/read" });
      } else if (message?.id === 2) {
        finish(weeklyUsage(message.result?.rateLimits));
      }
    });
    send({ id: 1, method: "initialize", params: { clientInfo: { name: "stream-deck-usage", version: "1.0.0" } } });
  });
}

// src/services/openUsagePage.ts
var PAGES = {
  claude: "claude://claude.ai/settings/usage",
  // The ChatGPT app has no link to its own usage page, so this one opens in the browser
  openai: "https://chatgpt.com/codex/cloud/settings/usage"
};
async function openUsagePage(app, open4 = openUrl) {
  await open4(PAGES[app]);
}

// src/services/planUsage.ts
var import_node_child_process6 = require("node:child_process");
var fs9 = __toESM(require("node:fs"));
var os5 = __toESM(require("node:os"));
var path7 = __toESM(require("node:path"));
var import_node_util5 = require("node:util");
function parseUsage(text2) {
  const read = (name, resets) => {
    const line = text2.match(new RegExp(`^${name}: (\\d+)% used.*$`, "m"));
    return line && { percent: Number(line[1]), resets: line[0].match(resets)?.[1] ?? null };
  };
  const week = read("Current week \\(all models\\)", /resets (\w+ \d+)/);
  const fiveHour = read("Current session", /resets .*?(\d+(?::\d+)?[ap]m)/);
  return week && { ...week, ...fiveHour && { fiveHour } };
}
async function readUsage(configDir, run2 = runClaude, baseEnv = process.env) {
  const env = Object.fromEntries(
    Object.entries(baseEnv).filter(([name]) => !/^(CLAUDE|ANTHROPIC_|AWS_)/.test(name))
  );
  env.USER ??= os5.userInfo().username;
  if (configDir) env.CLAUDE_CONFIG_DIR = configDir;
  try {
    return parseUsage(await run2(["-p", "/usage", "--no-session-persistence", "--safe-mode"], env));
  } catch {
    return null;
  }
}
async function runClaude(args, env) {
  const command = [path7.join(os5.homedir(), ".local/bin/claude"), "/opt/homebrew/bin/claude", "/usr/local/bin/claude"].find((file) => fs9.existsSync(file)) ?? "claude";
  const running = (0, import_node_util5.promisify)(import_node_child_process6.execFile)(command, args, { env, cwd: os5.tmpdir(), timeout: 6e4 });
  running.child.stdin?.end();
  return (await running).stdout;
}
var COLOURS2 = { ok: "#22C55E", high: "#F59E0B", full: "#EF4444", old: "#6B7280" };
function usageImage(usage, old, owner) {
  const fiveHour = usage?.fiveHour;
  const tightest = fiveHour && usage && fiveHour.percent > usage.percent ? fiveHour : usage;
  const levelOf = (limit) => old || !limit ? "old" : limit.percent >= 90 ? "full" : limit.percent >= 70 ? "high" : "ok";
  const bar = (limit, y, height) => `<rect x="16" y="${y}" width="112" height="${height}" rx="${height / 2}" fill="#374151"/>
<rect x="16" y="${y}" width="${112 * Math.min(limit?.percent ?? 0, 100) / 100}" height="${height}" rx="${height / 2}" fill="${COLOURS2[levelOf(limit)]}"/>`;
  const row = (label, limit, y) => `${svgText(y, 19, label, "#D1D5DB", label.length > 2 ? 40 : 27)}
${svgText(y, 23, `${limit.percent}%`, "#FFFFFF", limit.percent >= 100 ? 98 : 104)}
${bar(limit, y + 7, 8)}`;
  const body = usage && fiveHour ? `${row("5h", fiveHour, 62)}
${row("Week", usage, 99)}` : `${svgText(82, 46, usage ? `${usage.percent}%` : "--")}
${bar(usage, 96, 12)}`;
  const footer = old ? "not updated" : !tightest ? "no reading" : tightest.resets ? `resets ${tightest.resets}` : "";
  const svg = `<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg" data-level="${levelOf(tightest)}">
<rect width="144" height="144" rx="16" fill="#1F2937"/>
${owner.logo ? drawLogo(owner.logo, 12, 14, 24) : ""}${svgText(32, 20, owner.title, "#D1D5DB", owner.logo ? 82 : 72)}
${body}
${svgText(fiveHour ? 133 : 130, fiveHour ? 15 : 17, footer, "#D1D5DB")}
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// src/actions/OpenAiUsageAction.ts
var REFRESH_MS = 10 * 60 * 1e3;
var _OpenAiUsageAction_decorators, _init2, _a2;
_OpenAiUsageAction_decorators = [action({ UUID: "com.chfields.ghostty-claude.openai-usage" })];
var OpenAiUsageAction = class extends (_a2 = SingletonAction) {
  constructor() {
    super(...arguments);
    this.buttons = /* @__PURE__ */ new Map();
    this.timer = null;
    this.last = null;
    this.reading = null;
  }
  async onWillAppear(ev) {
    this.buttons.set(ev.action.id, ev.action);
    this.timer ??= setInterval(() => void this.refresh(), REFRESH_MS);
    await this.refresh();
  }
  onWillDisappear(ev) {
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
  async onKeyDown(ev) {
    const refreshed = this.refresh();
    try {
      await openUsagePage("openai");
    } catch (error) {
      streamDeck.logger.error("Could not open the usage page:", error);
      await ev.action.showAlert();
    }
    await refreshed;
  }
  /** There is one ChatGPT sign-in, so every button shows the same reading */
  refresh() {
    this.reading ??= this.read().finally(() => {
      this.reading = null;
    });
    return this.reading;
  }
  async read() {
    const usage = await readOpenAiUsage();
    if (!usage) streamDeck.logger.warn("Could not read Codex usage; is the ChatGPT app installed and signed in?");
    this.last = usage ?? this.last;
    const image = usageImage(this.last, !usage && this.last !== null, { title: "OpenAI", logo: openAiLogo() });
    await Promise.allSettled([...this.buttons.values()].map((button) => button.setImage(image)));
  }
};
_init2 = __decoratorStart(_a2);
OpenAiUsageAction = __decorateElement(_init2, 0, "OpenAiUsageAction", _OpenAiUsageAction_decorators, OpenAiUsageAction);
__runInitializers(_init2, 1, OpenAiUsageAction);

// src/services/detect.ts
var fs10 = __toESM(require("node:fs/promises"));
var os6 = __toESM(require("node:os"));
var path8 = __toESM(require("node:path"));
async function detectProjects(homeDir = os6.homedir()) {
  const file = path8.join(homeDir, "Library", "Application Support", "Claude", "remote-control-state.json");
  let identities;
  try {
    identities = JSON.parse(await fs10.readFile(file, "utf-8"))?.identities;
  } catch {
    return [];
  }
  const found = /* @__PURE__ */ new Map();
  for (const identity of values(identities)) {
    for (const entry of values(identity?.approvedFolders)) {
      const { channel_id: id, path: approved } = entry ?? {};
      const url = `https://claude.ai/code/project/${id}`;
      if (typeof approved !== "string" || !path8.isAbsolute(approved) || !projectId(url)) continue;
      const folder = path8.resolve(approved);
      found.set(`${id} ${folder}`, { url, folder, name: path8.basename(folder) });
    }
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name) || a.url.localeCompare(b.url));
}
function pickUnused(projects, buttons) {
  const idOf = ({ url }) => projectId(url) ?? chatGptProjectId(url);
  const used = new Set(buttons.map(idOf));
  return projects.find((project) => !used.has(idOf(project)));
}
async function detectAccounts(homeDir = os6.homedir()) {
  const accounts = [{ configDir: "", name: "Default (~/.claude)" }];
  const names = await fs10.readdir(homeDir).catch(() => []);
  for (const name of names.filter((n) => n.startsWith(".claude-")).sort()) {
    const configDir = path8.join(homeDir, name);
    if (await fs10.access(path8.join(configDir, ".claude.json")).then(() => true, () => false)) {
      accounts.push({ configDir, name: `~/${name}` });
    }
  }
  return accounts;
}
function values(value) {
  return typeof value === "object" && value !== null ? Object.values(value) : [];
}

// src/services/OpenAiProjects.ts
var os7 = __toESM(require("node:os"));
var path9 = __toESM(require("node:path"));
var SETTINGS = ["chatgpt-sidebar-state-v2", "local-projects", "thread-project-assignments"];
var OpenAiProjects = class {
  constructor(homeDir = os7.homedir()) {
    this.catalogDb = path9.join(homeDir, ".codex", "sqlite", "codex.db");
    this.settingsDb = path9.join(homeDir, ".codex", ".codex-global-state.sqlite");
    this.cached = new CachedRead([this.catalogDb, this.settingsDb], () => this.readChats(), []);
  }
  /** Projects to offer in the settings screen, by name */
  async list() {
    const { "chatgpt-sidebar-state-v2": accounts } = await this.readSettings().catch(() => ({}));
    const projects = values2(accounts).flatMap((account) => values2(account.projects)).flatMap(({ id, name }) => {
      const url = `https://chatgpt.com/g/${id}/project`;
      return chatGptProjectId(url) && typeof name === "string" ? [{ url, folder: "", name }] : [];
    });
    return [...new Map(projects.map((project) => [project.url, project])).values()].sort((a, b) => a.name.localeCompare(b.name) || a.url.localeCompare(b.url));
  }
  /** Every chat and thread in a project, newest first */
  chats(nowMs = Date.now()) {
    return this.cached.get(nowMs);
  }
  /** The app's own id for a ChatGPT project, if it is set up on this Mac */
  async localId(project) {
    const { "local-projects": local } = await this.readSettings().catch(() => ({}));
    const id = values2(local).find(({ chatGptBacking }) => chatGptBacking?.projectId === project)?.id;
    return typeof id === "string" ? id : void 0;
  }
  async readChats() {
    const [settings, rows] = await Promise.all([
      this.readSettings(),
      query(this.catalogDb, `select json_group_array(json_object('id', thread_id, 'project', project_id, 'cwd', cwd,
        'kind', iif(source_kind = 'chatgpt', 'chatgpt', 'codex')))
        from (select * from local_thread_catalog where not missing_candidate order by source_updated_at desc)`)
    ]);
    const linked = /* @__PURE__ */ new Map();
    const folders = [];
    for (const { id, rootPaths, chatGptBacking } of values2(settings["local-projects"])) {
      const project = chatGptBacking?.projectId;
      linked.set(id, project);
      for (const root of Array.isArray(rootPaths) ? rootPaths : []) {
        if (typeof root === "string") folders.push([path9.resolve(root), project]);
      }
    }
    folders.sort(([a], [b]) => b.length - a.length);
    const assigned = settings["thread-project-assignments"] ?? {};
    const projectOf = ({ id, kind, project, cwd: cwd2 }) => {
      if (kind === "chatgpt") return project;
      if (assigned[id]) return linked.get(assigned[id].projectId);
      return folders.find(([root]) => cwd2 === root || cwd2?.startsWith(`${root}/`))?.[1];
    };
    return rows.flatMap((row) => {
      const project = projectOf(row);
      return typeof project === "string" ? [{ id: row.id, kind: row.kind, project }] : [];
    });
  }
  async readSettings() {
    const keys = SETTINGS.map((key) => `'${key}'`).join();
    const rows = await query(
      this.settingsDb,
      `select json_group_array(json_object('key', key, 'value', json(value))) from settings where key in (${keys})`
    );
    return Object.fromEntries(rows.map(({ key, value }) => [key, value]));
  }
};
function values2(value) {
  const all = typeof value === "object" && value !== null ? Object.values(value) : [];
  return all.filter((each) => typeof each === "object" && each !== null);
}

// src/services/RemoteThreads.ts
var fs11 = __toESM(require("node:fs/promises"));
var os8 = __toESM(require("node:os"));
var path10 = __toESM(require("node:path"));
var REMOTE_ACTIVE_MS = 10 * 60 * 1e3;
var FIRST_READ_BYTES = 2 * 1024 * 1024;
var COMMAND = /^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d) .*?\[remote-bash\] vmUser=(\S+) mounts=(.*) cmdLen=\d+/;
function addThreads(sessions, threads) {
  const opened = new Set(sessions.map((session) => session.threadId));
  return [...sessions, ...threads.filter((thread) => !opened.has(thread.id))];
}
var RemoteThreads = class {
  constructor(homeDir = os8.homedir()) {
    this.threads = /* @__PURE__ */ new Map();
    /** How much of which file has been read */
    this.position = null;
    this.reading = null;
    this.file = path10.join(homeDir, "Library", "Logs", "Claude", "main.log");
  }
  /** The threads at work in a project's folder */
  async itemsFor(folder, nowMs = Date.now()) {
    await (this.reading ??= this.readNew().finally(() => {
      this.reading = null;
    }));
    const name = path10.basename(folder);
    if (!name) return [];
    return [...this.threads].filter(([, { folders, lastMs }]) => folders.includes(name) && nowMs - lastMs < REMOTE_ACTIVE_MS).map(([id]) => ({
      id,
      source: "desktop",
      title: id,
      displayName: id,
      claudeState: "working",
      workstreamName: null,
      projectFolder: folder
    }));
  }
  async readNew() {
    let handle;
    try {
      handle = await fs11.open(this.file, "r");
      const { ino, size } = await handle.stat();
      let offset = this.position ? this.position.offset : Math.max(0, size - FIRST_READ_BYTES);
      if (this.position && (this.position.inode !== ino || size < offset)) offset = 0;
      const { buffer, bytesRead } = await handle.read(Buffer.alloc(size - offset), 0, size - offset, offset);
      const end = buffer.subarray(0, bytesRead).lastIndexOf("\n") + 1;
      for (const line of buffer.toString("utf8", 0, end).split("\n")) this.note(line);
      this.position = { inode: ino, offset: offset + end };
    } catch {
    } finally {
      await handle?.close();
    }
  }
  note(line) {
    const match = line.match(COMMAND);
    if (!match) return;
    const [, day, time, id, mounts] = match;
    const folders = mounts.split(",").map((mount) => mount.replace(/:[^:]*$/, ""));
    this.threads.set(id, { folders, lastMs: (/* @__PURE__ */ new Date(`${day}T${time}`)).getTime() });
  }
};

// src/actions/ProjectAction.ts
var POLL_MS = 1e3;
var HOLD_MS = 500;
var _ProjectAction_decorators, _init3, _a3;
_ProjectAction_decorators = [action({ UUID: "com.chfields.ghostty-claude.project" })];
var ProjectAction = class extends (_a3 = SingletonAction) {
  constructor() {
    super(...arguments);
    this.sessions = new DesktopSessionClient();
    this.remoteThreads = new RemoteThreads();
    this.openAiSessions = new OpenAiSessionClient();
    this.openAiProjects = new OpenAiProjects();
    this.buttons = /* @__PURE__ */ new Map();
    this.timer = null;
    this.polling = false;
    /** Buttons held down, but not yet for long enough to start a session */
    this.holds = /* @__PURE__ */ new Map();
  }
  async onWillAppear(ev) {
    this.buttons.set(ev.action.id, { button: ev.action, settings: ev.payload.settings, shown: "" });
    this.timer ??= setInterval(() => void this.poll(), POLL_MS);
    await this.pickProject(ev.action);
    await this.poll();
  }
  /** Changed in the settings screen */
  async onDidReceiveSettings(ev) {
    const entry = this.buttons.get(ev.action.id);
    if (entry) entry.settings = ev.payload.settings;
    await this.poll();
  }
  /** The settings screen has opened and wants the list of projects */
  async onSendToPlugin(ev) {
    await ev.action.sendToPropertyInspector({ projects: await this.detectAll() });
  }
  onWillDisappear(ev) {
    this.endHold(ev.action.id);
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
  /** Held long enough, it starts a session without waiting to be let go */
  onKeyDown(ev) {
    this.endHold(ev.action.id);
    this.holds.set(ev.action.id, setTimeout(() => {
      this.holds.delete(ev.action.id);
      void this.attempt(ev.action, () => startInProject(ev.payload.settings, (id) => this.openAiProjects.localId(id)));
    }, HOLD_MS));
  }
  async onKeyUp(ev) {
    if (this.endHold(ev.action.id)) await this.attempt(ev.action, () => this.open(ev.payload.settings));
  }
  /** @returns whether the button was still waiting to count as held */
  endHold(id) {
    clearTimeout(this.holds.get(id));
    return this.holds.delete(id);
  }
  async attempt(button, run2) {
    try {
      await run2();
    } catch (err) {
      streamDeck.logger.warn(`Could not open the project: ${err}`);
      await button.showAlert();
    }
  }
  async open({ folder, url }) {
    const chatGptId = chatGptProjectId(url);
    if (chatGptId) return this.openChatGptProject(chatGptId);
    const { askingId } = summarizeProject(await this.sessions.getSessions(), folder ?? "");
    await (askingId ? openDesktopSession(askingId) : openProject(url));
  }
  async openChatGptProject(id) {
    const chats = (await this.openAiProjects.chats()).filter((chat2) => chat2.project === id);
    const { askingId } = summarizeProject(await this.openAiSessions.getSessions(), new Set(chats.map((chat2) => chat2.id)));
    const chat = chats.find((each) => each.id === askingId) ?? chats[0];
    await (chat ? openOpenAiSession(chat.id, chat.kind) : openUrl(`https://chatgpt.com/g/${id}/project`));
  }
  async detectAll() {
    return [...await detectProjects(), ...await this.openAiProjects.list()];
  }
  /** Set a newly added button to a project that isn't on another button on this page */
  async pickProject(button) {
    const entry = this.buttons.get(button.id);
    if (!entry || !isNewButton(entry.settings)) return;
    const projects = await this.detectAll();
    const project = pickUnused(projects, [...this.buttons.values()].map((other) => other.settings));
    if (!project || !isNewButton(entry.settings)) return;
    entry.settings = { ...project };
    await button.setSettings(entry.settings);
  }
  async poll() {
    if (this.polling) return;
    this.polling = true;
    try {
      const claude = once(() => this.sessions.getSessions());
      const chatGpt = once(() => Promise.all([this.openAiSessions.getSessions(), this.openAiProjects.chats()]));
      const summarize = async (folder, chatGptId) => {
        if (!chatGptId) return summarizeProject(addThreads(await claude(), await this.remoteThreads.itemsFor(folder)), folder);
        const [items, chats] = await chatGpt();
        return summarizeProject(items, new Set(chats.filter((chat) => chat.project === chatGptId).map((chat) => chat.id)));
      };
      const results = await Promise.allSettled([...this.buttons.values()].map(async (entry) => {
        const { name, folder, url } = entry.settings;
        const chatGptId = chatGptProjectId(url);
        const summary = await summarize(folder ?? "", chatGptId);
        const image = chatGptId ? projectImage(name || "Project", summary, openAiLogo(), "no recent chats") : projectImage(name || "Project", summary, claudeLogo());
        if (image !== entry.shown) {
          await entry.button.setImage(image);
          streamDeck.logger.info(`Project ${name || "Project"}: ${summary.state ?? "none"}, ${summary.count}`);
          entry.shown = image;
        }
      }));
      const failed = results.find((result) => result.status === "rejected");
      if (failed) throw failed.reason;
    } catch (err) {
      streamDeck.logger.warn(`Could not update project buttons: ${err}`);
    } finally {
      this.polling = false;
    }
  }
};
_init3 = __decoratorStart(_a3);
ProjectAction = __decorateElement(_init3, 0, "ProjectAction", _ProjectAction_decorators, ProjectAction);
__runInitializers(_init3, 1, ProjectAction);
function once(read) {
  let result;
  return () => result ??= read();
}

// src/services/skydive.ts
var import_node_child_process7 = require("node:child_process");
var fs12 = __toESM(require("node:fs"));
var os9 = __toESM(require("node:os"));
var path11 = __toESM(require("node:path"));
var import_node_util6 = require("node:util");
var SPEAK = "Speak to Skydive";
var CANCEL = "Cancel voice connection";
var MUTE = "Mute microphone";
var UNMUTE = "Unmute microphone";
var STOP = "Stop Skydive";
var SMALL_LISTENING = "Expand voice input: Listening";
var SCRIPT = `
function run(wanted) {
  const app = Application('System Events').processes.whose({ bundleIdentifier: 'com.openai.sky.dive' });
  if (app.length === 0) return '[]';
  const buttons = [];
  const walk = (parent, depth) => {
    const elements = parent.uiElements;
    const roles = elements.role();
    if (roles.includes('AXButton')) {
      const [help, value, size] = [elements.help(), elements.value(), elements.size()];
      if ([help, value, size].some(list => list.length !== roles.length)) throw new Error('Its window changed');
      roles.forEach((role, i) => {
        if (role !== 'AXButton') return;
        let name = help[i] || (size[i][0] >= 20 ? '${STOP}' : '');
        if (name === 'Expand voice input') name += ': ' + value[i];
        buttons.push([name, elements[i]]);
      });
    }
    roles.forEach((role, i) => { if (role === 'AXGroup' && depth < 8) walk(elements[i], depth + 1); });
  };
  const windows = app[0].windows;
  windows.name().forEach((name, i) => { if (name === 'Skydive Launcher') walk(windows[i], 0); });
  for (const name of wanted) {
    const found = buttons.find(button => button[0] === name);
    if (!found) continue;
    found[1].actions.byName('AXPress').perform();
    break;
  }
  return JSON.stringify(buttons.map(([name]) => name));
}`;
async function useControls(press) {
  const { stdout } = await (0, import_node_util6.promisify)(import_node_child_process7.execFile)(
    "/usr/bin/osascript",
    ["-l", "JavaScript", "-e", SCRIPT, ...press],
    { timeout: 5e3 }
  );
  return JSON.parse(stdout);
}
var isInstalled = () => fs12.existsSync(path11.join(os9.homedir(), ".codex", "skydive", "Skydive.app"));
var noAccess = (error) => /assistive access|not authori[sz]ed|-25211|-1743/i.test(String(error));
var Skydive = class {
  constructor(installed = isInstalled, control = useControls, open4 = openUrl, wait = () => new Promise((resolve3) => setTimeout(resolve3, 300))) {
    this.installed = installed;
    this.control = control;
    this.open = open4;
    this.wait = wait;
  }
  /** Skydive's buttons as they were before the first of the given ones was pressed */
  async buttons(...press) {
    for (let attempt = 1; ; attempt++) {
      try {
        return await this.control(press);
      } catch (error) {
        if (attempt === 3 || !/-1719|window changed/.test(String(error)) || noAccess(error)) throw error;
        await this.wait();
      }
    }
  }
  async state() {
    if (!this.installed()) return "missing";
    let names;
    try {
      names = await this.buttons();
    } catch (error) {
      if (noAccess(error)) return "noAccess";
      throw error;
    }
    if (names.includes(MUTE) || names.includes(SMALL_LISTENING)) return "listening";
    if (names.includes(UNMUTE)) return "muted";
    if (names.includes(CANCEL)) return "connecting";
    if (names.includes(SPEAK)) return "off";
    return names.length === 0 ? "closed" : "unknown";
  }
  /** Open Skydive, or turn its microphone on or off */
  async press() {
    if (!this.installed()) throw new Error("Skydive isn't installed");
    const toggles = [MUTE, UNMUTE, CANCEL, SPEAK];
    try {
      for (let attempt = 0; attempt < 5; attempt++) {
        const names = await this.buttons(...toggles, SMALL_LISTENING);
        if (names.length === 0) return void await this.open("codex://skydive");
        if (toggles.some((name) => names.includes(name))) return;
        if (!names.includes(SMALL_LISTENING)) throw new Error(`Skydive has unknown buttons: ${names.join(", ")}`);
        await this.wait();
      }
    } catch (error) {
      if (noAccess(error)) return void await this.open("codex://skydive");
      throw error;
    }
    throw new Error("Skydive did not expand");
  }
  /** Stop what Skydive is doing, and its microphone */
  async stop() {
    if (this.installed()) await this.buttons(STOP, CANCEL);
  }
};
var LOOKS = {
  missing: ["#6B7280", "not installed"],
  noAccess: ["#F59E0B", "needs access"],
  unknown: ["#F59E0B", "can't read"],
  closed: ["#6B7280", "press to open"],
  off: ["#6B7280", "mic off"],
  connecting: ["#3B82F6", "connecting"],
  listening: ["#EF4444", "listening"],
  muted: ["#6B7280", "muted"]
};
function skydiveImage(state) {
  const [color, label] = LOOKS[state];
  const slash = "M46 48l52 56";
  const maybeLive = state === "listening" || state === "noAccess" || state === "unknown";
  return `data:image/svg+xml,${encodeURIComponent(`<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg">
<rect width="144" height="144" rx="16" fill="${state === "listening" ? color : "#1F2937"}"/>
${svgText(32, 22, "Skydive")}
<g fill="none" stroke="${state === "listening" ? "#FFFFFF" : color}" stroke-width="5" stroke-linecap="round">
<rect x="61" y="46" width="22" height="36" rx="11" fill="${state === "listening" ? "#FFFFFF" : color}"/>
<path d="M50 70a22 22 0 0 0 44 0M72 92v12M60 105h24"/>
${maybeLive ? "" : `<path d="${slash}" stroke="#1F2937" stroke-width="13"/><path class="slash" d="${slash}"/>`}
</g>
${svgText(131, 17, label)}
</svg>`)}`;
}

// src/actions/SkydiveAction.ts
var POLL_MS2 = 2e3;
var HOLD_MS2 = 500;
var _SkydiveAction_decorators, _init4, _a4;
_SkydiveAction_decorators = [action({ UUID: "com.chfields.ghostty-claude.skydive" })];
var SkydiveAction = class extends (_a4 = SingletonAction) {
  constructor() {
    super(...arguments);
    this.skydive = new Skydive();
    this.buttons = /* @__PURE__ */ new Map();
    /** Buttons held down, but not yet for long enough to stop Skydive */
    this.holds = /* @__PURE__ */ new Map();
    this.timer = null;
    this.polling = false;
    this.busy = false;
    this.problem = "";
    this.last = null;
  }
  async onWillAppear(ev) {
    this.buttons.set(ev.action.id, { button: ev.action, shown: "" });
    this.timer ??= setInterval(() => void this.poll(), POLL_MS2);
    await this.poll();
  }
  onWillDisappear(ev) {
    this.endHold(ev.action.id);
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
  onKeyDown(ev) {
    this.endHold(ev.action.id);
    this.holds.set(ev.action.id, setTimeout(() => {
      this.holds.delete(ev.action.id);
      void this.attempt(ev.action, () => this.skydive.stop());
    }, HOLD_MS2));
  }
  async onKeyUp(ev) {
    if (this.endHold(ev.action.id)) await this.attempt(ev.action, () => this.skydive.press());
  }
  /** @returns whether the button was still waiting to count as held */
  endHold(id) {
    clearTimeout(this.holds.get(id));
    return this.holds.delete(id);
  }
  /** One at a time, so a quick second press can't act on a state that is about to change */
  async attempt(button, run2) {
    if (this.busy) return;
    this.busy = true;
    try {
      await run2();
    } catch (error) {
      streamDeck.logger.warn(`Could not control Skydive: ${error}`);
      await button.showAlert();
    } finally {
      this.busy = false;
    }
    await this.poll();
  }
  async poll() {
    if (this.polling) return;
    this.polling = true;
    try {
      const state = await this.readState();
      if (state !== this.last) streamDeck.logger.info(`Skydive: ${state}`);
      this.last = state;
      const image = skydiveImage(state);
      for (const entry of this.buttons.values()) {
        if (entry.shown === image) continue;
        await entry.button.setImage(image);
        entry.shown = image;
      }
    } catch (error) {
      streamDeck.logger.warn(`Could not draw the Skydive button: ${error}`);
    } finally {
      this.polling = false;
    }
  }
  async readState() {
    try {
      const state = await this.skydive.state();
      this.problem = "";
      return state;
    } catch (error) {
      if (this.problem !== String(error)) streamDeck.logger.warn(`Could not read Skydive: ${error}`);
      this.problem = String(error);
      return "unknown";
    }
  }
};
_init4 = __decoratorStart(_a4);
SkydiveAction = __decorateElement(_init4, 0, "SkydiveAction", _SkydiveAction_decorators, SkydiveAction);
__runInitializers(_init4, 1, SkydiveAction);

// src/actions/UsageAction.ts
var REFRESH_MS2 = 10 * 60 * 1e3;
var _UsageAction_decorators, _init5, _a5;
_UsageAction_decorators = [action({ UUID: "com.chfields.ghostty-claude.usage" })];
var UsageAction = class extends (_a5 = SingletonAction) {
  constructor() {
    super(...arguments);
    this.buttons = /* @__PURE__ */ new Map();
  }
  async onWillAppear(ev) {
    const { action: button, payload } = ev;
    const previous = this.buttons.get(button.id);
    clearInterval(previous?.timer);
    this.buttons.set(button.id, {
      timer: setInterval(() => void this.refresh(button), REFRESH_MS2),
      configDir: payload.settings.configDir,
      last: previous?.last ?? null,
      busy: false
    });
    await this.refresh(button);
  }
  onWillDisappear(ev) {
    clearInterval(this.buttons.get(ev.action.id)?.timer);
    this.buttons.delete(ev.action.id);
  }
  async onKeyDown(ev) {
    const refreshed = this.refresh(ev.action);
    try {
      await openUsagePage("claude");
    } catch (error) {
      streamDeck.logger.error("Could not open the usage page:", error);
      await ev.action.showAlert();
    }
    await refreshed;
  }
  /** Changed in the settings screen */
  async onDidReceiveSettings(ev) {
    const state = this.buttons.get(ev.action.id);
    if (!state || (state.configDir ?? "") === (ev.payload.settings.configDir ?? "")) return;
    state.configDir = ev.payload.settings.configDir;
    state.last = null;
    await this.refresh(ev.action);
  }
  /** The settings screen has opened and wants the list of accounts */
  async onSendToPlugin(ev) {
    await ev.action.sendToPropertyInspector({ accounts: await detectAccounts() });
  }
  async refresh(button) {
    const state = this.buttons.get(button.id);
    if (!state || state.busy) return;
    state.busy = true;
    try {
      let configDir;
      let usage;
      do {
        configDir = state.configDir;
        usage = await readUsage(configDir);
      } while (state.configDir !== configDir);
      if (this.buttons.get(button.id) !== state) return;
      if (!usage) streamDeck.logger.warn("Could not read plan usage; is Claude Code signed in?");
      state.last = usage ?? state.last;
      await button.setImage(usageImage(state.last, !usage && state.last !== null, { title: "Claude", logo: claudeLogo() }));
    } finally {
      state.busy = false;
    }
  }
};
_init5 = __decoratorStart(_a5);
UsageAction = __decorateElement(_init5, 0, "UsageAction", _UsageAction_decorators, UsageAction);
__runInitializers(_init5, 1, UsageAction);

// src/plugin.ts
streamDeck.logger.setLevel(LogLevel.DEBUG);
streamDeck.actions.registerAction(new GhosttyWindowAction());
streamDeck.actions.registerAction(new UsageAction());
streamDeck.actions.registerAction(new OpenAiUsageAction());
streamDeck.actions.registerAction(new ProjectAction());
streamDeck.actions.registerAction(new SkydiveAction());
streamDeck.connect();
/*! Bundled license information:

@elgato/streamdeck/dist/index.js:
  (**!
   * @author Elgato
   * @module elgato/streamdeck
   * @license MIT
   * @copyright Copyright (c) Corsair Memory Inc.
   *)
*/
