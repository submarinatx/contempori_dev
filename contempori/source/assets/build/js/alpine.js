/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*************************************!*\
  !*** ./source/_assets/js/alpine.js ***!
  \*************************************/
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return exports; }; var exports = {}, Op = Object.prototype, hasOwn = Op.hasOwnProperty, $Symbol = "function" == typeof Symbol ? Symbol : {}, iteratorSymbol = $Symbol.iterator || "@@iterator", asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator", toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag"; function define(obj, key, value) { return Object.defineProperty(obj, key, { value: value, enumerable: !0, configurable: !0, writable: !0 }), obj[key]; } try { define({}, ""); } catch (err) { define = function define(obj, key, value) { return obj[key] = value; }; } function wrap(innerFn, outerFn, self, tryLocsList) { var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator, generator = Object.create(protoGenerator.prototype), context = new Context(tryLocsList || []); return generator._invoke = function (innerFn, self, context) { var state = "suspendedStart"; return function (method, arg) { if ("executing" === state) throw new Error("Generator is already running"); if ("completed" === state) { if ("throw" === method) throw arg; return doneResult(); } for (context.method = method, context.arg = arg;;) { var delegate = context.delegate; if (delegate) { var delegateResult = maybeInvokeDelegate(delegate, context); if (delegateResult) { if (delegateResult === ContinueSentinel) continue; return delegateResult; } } if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) { if ("suspendedStart" === state) throw state = "completed", context.arg; context.dispatchException(context.arg); } else "return" === context.method && context.abrupt("return", context.arg); state = "executing"; var record = tryCatch(innerFn, self, context); if ("normal" === record.type) { if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue; return { value: record.arg, done: context.done }; } "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg); } }; }(innerFn, self, context), generator; } function tryCatch(fn, obj, arg) { try { return { type: "normal", arg: fn.call(obj, arg) }; } catch (err) { return { type: "throw", arg: err }; } } exports.wrap = wrap; var ContinueSentinel = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var IteratorPrototype = {}; define(IteratorPrototype, iteratorSymbol, function () { return this; }); var getProto = Object.getPrototypeOf, NativeIteratorPrototype = getProto && getProto(getProto(values([]))); NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype); var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype); function defineIteratorMethods(prototype) { ["next", "throw", "return"].forEach(function (method) { define(prototype, method, function (arg) { return this._invoke(method, arg); }); }); } function AsyncIterator(generator, PromiseImpl) { function invoke(method, arg, resolve, reject) { var record = tryCatch(generator[method], generator, arg); if ("throw" !== record.type) { var result = record.arg, value = result.value; return value && "object" == _typeof(value) && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) { invoke("next", value, resolve, reject); }, function (err) { invoke("throw", err, resolve, reject); }) : PromiseImpl.resolve(value).then(function (unwrapped) { result.value = unwrapped, resolve(result); }, function (error) { return invoke("throw", error, resolve, reject); }); } reject(record.arg); } var previousPromise; this._invoke = function (method, arg) { function callInvokeWithMethodAndArg() { return new PromiseImpl(function (resolve, reject) { invoke(method, arg, resolve, reject); }); } return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); }; } function maybeInvokeDelegate(delegate, context) { var method = delegate.iterator[context.method]; if (undefined === method) { if (context.delegate = null, "throw" === context.method) { if (delegate.iterator["return"] && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method)) return ContinueSentinel; context.method = "throw", context.arg = new TypeError("The iterator does not provide a 'throw' method"); } return ContinueSentinel; } var record = tryCatch(method, delegate.iterator, context.arg); if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel; var info = record.arg; return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel); } function pushTryEntry(locs) { var entry = { tryLoc: locs[0] }; 1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry); } function resetTryEntry(entry) { var record = entry.completion || {}; record.type = "normal", delete record.arg, entry.completion = record; } function Context(tryLocsList) { this.tryEntries = [{ tryLoc: "root" }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0); } function values(iterable) { if (iterable) { var iteratorMethod = iterable[iteratorSymbol]; if (iteratorMethod) return iteratorMethod.call(iterable); if ("function" == typeof iterable.next) return iterable; if (!isNaN(iterable.length)) { var i = -1, next = function next() { for (; ++i < iterable.length;) { if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next; } return next.value = undefined, next.done = !0, next; }; return next.next = next; } } return { next: doneResult }; } function doneResult() { return { value: undefined, done: !0 }; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, define(Gp, "constructor", GeneratorFunctionPrototype), define(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) { var ctor = "function" == typeof genFun && genFun.constructor; return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name)); }, exports.mark = function (genFun) { return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun; }, exports.awrap = function (arg) { return { __await: arg }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () { return this; }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) { void 0 === PromiseImpl && (PromiseImpl = Promise); var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl); return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) { return result.done ? result.value : iter.next(); }); }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () { return this; }), define(Gp, "toString", function () { return "[object Generator]"; }), exports.keys = function (object) { var keys = []; for (var key in object) { keys.push(key); } return keys.reverse(), function next() { for (; keys.length;) { var key = keys.pop(); if (key in object) return next.value = key, next.done = !1, next; } return next.done = !0, next; }; }, exports.values = values, Context.prototype = { constructor: Context, reset: function reset(skipTempReset) { if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) { "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined); } }, stop: function stop() { this.done = !0; var rootRecord = this.tryEntries[0].completion; if ("throw" === rootRecord.type) throw rootRecord.arg; return this.rval; }, dispatchException: function dispatchException(exception) { if (this.done) throw exception; var context = this; function handle(loc, caught) { return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught; } for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i], record = entry.completion; if ("root" === entry.tryLoc) return handle("end"); if (entry.tryLoc <= this.prev) { var hasCatch = hasOwn.call(entry, "catchLoc"), hasFinally = hasOwn.call(entry, "finallyLoc"); if (hasCatch && hasFinally) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } else if (hasCatch) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); } else { if (!hasFinally) throw new Error("try statement without catch or finally"); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } } } }, abrupt: function abrupt(type, arg) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) { var finallyEntry = entry; break; } } finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null); var record = finallyEntry ? finallyEntry.completion : {}; return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record); }, complete: function complete(record, afterLoc) { if ("throw" === record.type) throw record.arg; return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel; }, finish: function finish(finallyLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel; } }, "catch": function _catch(tryLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc === tryLoc) { var record = entry.completion; if ("throw" === record.type) { var thrown = record.arg; resetTryEntry(entry); } return thrown; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(iterable, resultName, nextLoc) { return this.delegate = { iterator: values(iterable), resultName: resultName, nextLoc: nextLoc }, "next" === this.method && (this.arg = undefined), ContinueSentinel; } }, exports; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

(function () {
  var _ts, _rs;

  var We = !1,
      Ge = !1,
      j = [];

  function Nt(e) {
    nn(e);
  }

  function nn(e) {
    j.includes(e) || j.push(e), on();
  }

  function he(e) {
    var t = j.indexOf(e);
    t !== -1 && j.splice(t, 1);
  }

  function on() {
    !Ge && !We && (We = !0, queueMicrotask(sn));
  }

  function sn() {
    We = !1, Ge = !0;

    for (var e = 0; e < j.length; e++) {
      j[e]();
    }

    j.length = 0, Ge = !1;
  }

  var A,
      K,
      Y,
      Ye,
      Je = !0;

  function Pt(e) {
    Je = !1, e(), Je = !0;
  }

  function It(e) {
    A = e.reactive, Y = e.release, K = function K(t) {
      return e.effect(t, {
        scheduler: function scheduler(r) {
          Je ? Nt(r) : r();
        }
      });
    }, Ye = e.raw;
  }

  function Ze(e) {
    K = e;
  }

  function Dt(e) {
    var t = function t() {};

    return [function (n) {
      var i = K(n);
      return e._x_effects || (e._x_effects = new Set(), e._x_runEffects = function () {
        e._x_effects.forEach(function (o) {
          return o();
        });
      }), e._x_effects.add(i), t = function t() {
        i !== void 0 && (e._x_effects["delete"](i), Y(i));
      }, i;
    }, function () {
      t();
    }];
  }

  var $t = [],
      Lt = [],
      Ft = [];

  function jt(e) {
    Ft.push(e);
  }

  function _e(e, t) {
    typeof t == "function" ? (e._x_cleanups || (e._x_cleanups = []), e._x_cleanups.push(t)) : (t = e, Lt.push(t));
  }

  function Kt(e) {
    $t.push(e);
  }

  function Bt(e, t, r) {
    e._x_attributeCleanups || (e._x_attributeCleanups = {}), e._x_attributeCleanups[t] || (e._x_attributeCleanups[t] = []), e._x_attributeCleanups[t].push(r);
  }

  function Qe(e, t) {
    !e._x_attributeCleanups || Object.entries(e._x_attributeCleanups).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
          r = _ref2[0],
          n = _ref2[1];

      (t === void 0 || t.includes(r)) && (n.forEach(function (i) {
        return i();
      }), delete e._x_attributeCleanups[r]);
    });
  }

  var et = new MutationObserver(Xe),
      tt = !1;

  function rt() {
    et.observe(document, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeOldValue: !0
    }), tt = !0;
  }

  function cn() {
    an(), et.disconnect(), tt = !1;
  }

  var ee = [],
      nt = !1;

  function an() {
    ee = ee.concat(et.takeRecords()), ee.length && !nt && (nt = !0, queueMicrotask(function () {
      ln(), nt = !1;
    }));
  }

  function ln() {
    Xe(ee), ee.length = 0;
  }

  function m(e) {
    if (!tt) return e();
    cn();
    var t = e();
    return rt(), t;
  }

  var it = !1,
      ge = [];

  function zt() {
    it = !0;
  }

  function Vt() {
    it = !1, Xe(ge), ge = [];
  }

  function Xe(e) {
    if (it) {
      ge = ge.concat(e);
      return;
    }

    var t = [],
        r = [],
        n = new Map(),
        i = new Map();

    for (var o = 0; o < e.length; o++) {
      if (!e[o].target._x_ignoreMutationObserver && (e[o].type === "childList" && (e[o].addedNodes.forEach(function (s) {
        return s.nodeType === 1 && t.push(s);
      }), e[o].removedNodes.forEach(function (s) {
        return s.nodeType === 1 && r.push(s);
      })), e[o].type === "attributes")) {
        (function () {
          var s = e[o].target,
              a = e[o].attributeName,
              c = e[o].oldValue,
              l = function l() {
            n.has(s) || n.set(s, []), n.get(s).push({
              name: a,
              value: s.getAttribute(a)
            });
          },
              u = function u() {
            i.has(s) || i.set(s, []), i.get(s).push(a);
          };

          s.hasAttribute(a) && c === null ? l() : s.hasAttribute(a) ? (u(), l()) : u();
        })();
      }
    }

    i.forEach(function (o, s) {
      Qe(s, o);
    }), n.forEach(function (o, s) {
      $t.forEach(function (a) {
        return a(s, o);
      });
    });

    var _loop = function _loop() {
      var o = _r2[_i2];
      if (!t.includes(o) && (Lt.forEach(function (s) {
        return s(o);
      }), o._x_cleanups)) for (; o._x_cleanups.length;) {
        o._x_cleanups.pop()();
      }
    };

    for (var _i2 = 0, _r2 = r; _i2 < _r2.length; _i2++) {
      _loop();
    }

    t.forEach(function (o) {
      o._x_ignoreSelf = !0, o._x_ignore = !0;
    });

    var _loop2 = function _loop2() {
      var o = _t2[_i3];
      r.includes(o) || !o.isConnected || (delete o._x_ignoreSelf, delete o._x_ignore, Ft.forEach(function (s) {
        return s(o);
      }), o._x_ignore = !0, o._x_ignoreSelf = !0);
    };

    for (var _i3 = 0, _t2 = t; _i3 < _t2.length; _i3++) {
      _loop2();
    }

    t.forEach(function (o) {
      delete o._x_ignoreSelf, delete o._x_ignore;
    }), t = null, r = null, n = null, i = null;
  }

  function xe(e) {
    return P(N(e));
  }

  function C(e, t, r) {
    return e._x_dataStack = [t].concat(_toConsumableArray(N(r || e))), function () {
      e._x_dataStack = e._x_dataStack.filter(function (n) {
        return n !== t;
      });
    };
  }

  function ot(e, t) {
    var r = e._x_dataStack[0];
    Object.entries(t).forEach(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2),
          n = _ref4[0],
          i = _ref4[1];

      r[n] = i;
    });
  }

  function N(e) {
    return e._x_dataStack ? e._x_dataStack : typeof ShadowRoot == "function" && e instanceof ShadowRoot ? N(e.host) : e.parentNode ? N(e.parentNode) : [];
  }

  function P(e) {
    var t = new Proxy({}, {
      ownKeys: function ownKeys() {
        return Array.from(new Set(e.flatMap(function (r) {
          return Object.keys(r);
        })));
      },
      has: function has(r, n) {
        return e.some(function (i) {
          return i.hasOwnProperty(n);
        });
      },
      get: function get(r, n) {
        return (e.find(function (i) {
          if (i.hasOwnProperty(n)) {
            var o = Object.getOwnPropertyDescriptor(i, n);
            if (o.get && o.get._x_alreadyBound || o.set && o.set._x_alreadyBound) return !0;

            if ((o.get || o.set) && o.enumerable) {
              var s = o.get,
                  a = o.set,
                  c = o;
              s = s && s.bind(t), a = a && a.bind(t), s && (s._x_alreadyBound = !0), a && (a._x_alreadyBound = !0), Object.defineProperty(i, n, _objectSpread(_objectSpread({}, c), {}, {
                get: s,
                set: a
              }));
            }

            return !0;
          }

          return !1;
        }) || {})[n];
      },
      set: function set(r, n, i) {
        var o = e.find(function (s) {
          return s.hasOwnProperty(n);
        });
        return o ? o[n] = i : e[e.length - 1][n] = i, !0;
      }
    });
    return t;
  }

  function ye(e) {
    var t = function t(n) {
      return _typeof(n) == "object" && !Array.isArray(n) && n !== null;
    },
        r = function r(n) {
      var i = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
      Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(function (_ref5) {
        var _ref6 = _slicedToArray(_ref5, 2),
            o = _ref6[0],
            _ref6$ = _ref6[1],
            s = _ref6$.value,
            a = _ref6$.enumerable;

        if (a === !1 || s === void 0) return;
        var c = i === "" ? o : "".concat(i, ".").concat(o);
        _typeof(s) == "object" && s !== null && s._x_interceptor ? n[o] = s.initialize(e, c, o) : t(s) && s !== n && !(s instanceof Element) && r(s, c);
      });
    };

    return r(e);
  }

  function be(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
    var r = {
      initialValue: void 0,
      _x_interceptor: !0,
      initialize: function initialize(n, i, o) {
        return e(this.initialValue, function () {
          return un(n, i);
        }, function (s) {
          return st(n, i, s);
        }, i, o);
      }
    };
    return t(r), function (n) {
      if (_typeof(n) == "object" && n !== null && n._x_interceptor) {
        var i = r.initialize.bind(r);

        r.initialize = function (o, s, a) {
          var c = n.initialize(o, s, a);
          return r.initialValue = c, i(o, s, a);
        };
      } else r.initialValue = n;

      return r;
    };
  }

  function un(e, t) {
    return t.split(".").reduce(function (r, n) {
      return r[n];
    }, e);
  }

  function st(e, t, r) {
    if (typeof t == "string" && (t = t.split(".")), t.length === 1) e[t[0]] = r;else {
      if (t.length === 0) throw error;
      return e[t[0]] || (e[t[0]] = {}), st(e[t[0]], t.slice(1), r);
    }
  }

  var Ht = {};

  function x(e, t) {
    Ht[e] = t;
  }

  function te(e, t) {
    return Object.entries(Ht).forEach(function (_ref7) {
      var _ref8 = _slicedToArray(_ref7, 2),
          r = _ref8[0],
          n = _ref8[1];

      Object.defineProperty(e, "$".concat(r), {
        get: function get() {
          var _at = at(t),
              _at2 = _slicedToArray(_at, 2),
              i = _at2[0],
              o = _at2[1];

          return i = _objectSpread({
            interceptor: be
          }, i), _e(t, o), n(t, i);
        },
        enumerable: !1
      });
    }), e;
  }

  function qt(e, t, r) {
    try {
      for (var _len = arguments.length, n = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++) {
        n[_key - 3] = arguments[_key];
      }

      return r.apply(void 0, n);
    } catch (i) {
      J(i, e, t);
    }
  }

  function J(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : void 0;
    Object.assign(e, {
      el: t,
      expression: r
    }), console.warn("Alpine Expression Error: ".concat(e.message, "\n\n").concat(r ? 'Expression: "' + r + "\"\n\n" : ""), t), setTimeout(function () {
      throw e;
    }, 0);
  }

  var ve = !0;

  function Ut(e) {
    var t = ve;
    ve = !1, e(), ve = t;
  }

  function k(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var n;
    return _(e, t)(function (i) {
      return n = i;
    }, r), n;
  }

  function _() {
    return Wt.apply(void 0, arguments);
  }

  var Wt = ct;

  function Gt(e) {
    Wt = e;
  }

  function ct(e, t) {
    var r = {};
    te(r, e);
    var n = [r].concat(_toConsumableArray(N(e)));
    if (typeof t == "function") return fn(n, t);
    var i = dn(n, t, e);
    return qt.bind(null, e, t, i);
  }

  function fn(e, t) {
    return function () {
      var r = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};

      var _ref9 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
          _ref9$scope = _ref9.scope,
          n = _ref9$scope === void 0 ? {} : _ref9$scope,
          _ref9$params = _ref9.params,
          i = _ref9$params === void 0 ? [] : _ref9$params;

      var o = t.apply(P([n].concat(_toConsumableArray(e))), i);
      we(r, o);
    };
  }

  var lt = {};

  function pn(e, t) {
    if (lt[e]) return lt[e];

    var r = Object.getPrototypeOf( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
            case "end":
              return _context.stop();
          }
        }
      }, _callee);
    }))).constructor,
        n = /^[\n\s]*if.*\(.*\)/.test(e) || /^(let|const)\s/.test(e) ? "(() => { ".concat(e, " })()") : e,
        o = function () {
      try {
        return new r(["__self", "scope"], "with (scope) { __self.result = ".concat(n, " }; __self.finished = true; return __self.result;"));
      } catch (s) {
        return J(s, t, e), Promise.resolve();
      }
    }();

    return lt[e] = o, o;
  }

  function dn(e, t, r) {
    var n = pn(t, r);
    return function () {
      var i = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};

      var _ref11 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
          _ref11$scope = _ref11.scope,
          o = _ref11$scope === void 0 ? {} : _ref11$scope,
          _ref11$params = _ref11.params,
          s = _ref11$params === void 0 ? [] : _ref11$params;

      n.result = void 0, n.finished = !1;
      var a = P([o].concat(_toConsumableArray(e)));

      if (typeof n == "function") {
        var c = n(n, a)["catch"](function (l) {
          return J(l, r, t);
        });
        n.finished ? (we(i, n.result, a, s, r), n.result = void 0) : c.then(function (l) {
          we(i, l, a, s, r);
        })["catch"](function (l) {
          return J(l, r, t);
        })["finally"](function () {
          return n.result = void 0;
        });
      }
    };
  }

  function we(e, t, r, n, i) {
    if (ve && typeof t == "function") {
      var o = t.apply(r, n);
      o instanceof Promise ? o.then(function (s) {
        return we(e, s, r, n);
      })["catch"](function (s) {
        return J(s, i, t);
      }) : e(o);
    } else e(t);
  }

  var ut = "x-";

  function E() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
    return ut + e;
  }

  function Yt(e) {
    ut = e;
  }

  var Jt = {};

  function d(e, t) {
    Jt[e] = t;
  }

  function re(e, t, r) {
    var n = {};
    return Array.from(t).map(Zt(function (o, s) {
      return n[o] = s;
    })).filter(Qt).map(hn(n, r)).sort(_n).map(function (o) {
      return mn(e, o);
    });
  }

  function Xt(e) {
    return Array.from(e).map(Zt()).filter(function (t) {
      return !Qt(t);
    });
  }

  var ft = !1,
      ne = new Map(),
      er = Symbol();

  function tr(e) {
    ft = !0;
    var t = Symbol();
    er = t, ne.set(t, []);

    var r = function r() {
      for (; ne.get(t).length;) {
        ne.get(t).shift()();
      }

      ne["delete"](t);
    },
        n = function n() {
      ft = !1, r();
    };

    e(r), n();
  }

  function at(e) {
    var t = [],
        r = function r(a) {
      return t.push(a);
    },
        _Dt = Dt(e),
        _Dt2 = _slicedToArray(_Dt, 2),
        n = _Dt2[0],
        i = _Dt2[1];

    return t.push(i), [{
      Alpine: I,
      effect: n,
      cleanup: r,
      evaluateLater: _.bind(_, e),
      evaluate: k.bind(k, e)
    }, function () {
      return t.forEach(function (a) {
        return a();
      });
    }];
  }

  function mn(e, t) {
    var r = function r() {},
        n = Jt[t.type] || r,
        _at3 = at(e),
        _at4 = _slicedToArray(_at3, 2),
        i = _at4[0],
        o = _at4[1];

    Bt(e, t.original, o);

    var s = function s() {
      e._x_ignore || e._x_ignoreSelf || (n.inline && n.inline(e, t, i), n = n.bind(n, e, t, i), ft ? ne.get(er).push(n) : n());
    };

    return s.runCleanups = o, s;
  }

  var Ee = function Ee(e, t) {
    return function (_ref12) {
      var r = _ref12.name,
          n = _ref12.value;
      return r.startsWith(e) && (r = r.replace(e, t)), {
        name: r,
        value: n
      };
    };
  },
      Se = function Se(e) {
    return e;
  };

  function Zt() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};
    return function (_ref13) {
      var t = _ref13.name,
          r = _ref13.value;

      var _rr$reduce = rr.reduce(function (o, s) {
        return s(o);
      }, {
        name: t,
        value: r
      }),
          n = _rr$reduce.name,
          i = _rr$reduce.value;

      return n !== t && e(n, t), {
        name: n,
        value: i
      };
    };
  }

  var rr = [];

  function Z(e) {
    rr.push(e);
  }

  function Qt(_ref14) {
    var e = _ref14.name;
    return nr().test(e);
  }

  var nr = function nr() {
    return new RegExp("^".concat(ut, "([^:^.]+)\\b"));
  };

  function hn(e, t) {
    return function (_ref15) {
      var r = _ref15.name,
          n = _ref15.value;
      var i = r.match(nr()),
          o = r.match(/:([a-zA-Z0-9\-:]+)/),
          s = r.match(/\.[^.\]]+(?=[^\]]*$)/g) || [],
          a = t || e[r] || r;
      return {
        type: i ? i[1] : null,
        value: o ? o[1] : null,
        modifiers: s.map(function (c) {
          return c.replace(".", "");
        }),
        expression: n,
        original: a
      };
    };
  }

  var dt = "DEFAULT",
      Ae = ["ignore", "ref", "data", "id", "bind", "init", "for", "mask", "model", "modelable", "transition", "show", "if", dt, "teleport", "element"];

  function _n(e, t) {
    var r = Ae.indexOf(e.type) === -1 ? dt : e.type,
        n = Ae.indexOf(t.type) === -1 ? dt : t.type;
    return Ae.indexOf(r) - Ae.indexOf(n);
  }

  function B(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    e.dispatchEvent(new CustomEvent(t, {
      detail: r,
      bubbles: !0,
      composed: !0,
      cancelable: !0
    }));
  }

  var pt = [],
      mt = !1;

  function Te() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};
    return queueMicrotask(function () {
      mt || setTimeout(function () {
        Oe();
      });
    }), new Promise(function (t) {
      pt.push(function () {
        e(), t();
      });
    });
  }

  function Oe() {
    for (mt = !1; pt.length;) {
      pt.shift()();
    }
  }

  function ir() {
    mt = !0;
  }

  function R(e, t) {
    if (typeof ShadowRoot == "function" && e instanceof ShadowRoot) {
      Array.from(e.children).forEach(function (i) {
        return R(i, t);
      });
      return;
    }

    var r = !1;
    if (t(e, function () {
      return r = !0;
    }), r) return;
    var n = e.firstElementChild;

    for (; n;) {
      R(n, t, !1), n = n.nextElementSibling;
    }
  }

  function O(e) {
    var _console;

    for (var _len2 = arguments.length, t = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      t[_key2 - 1] = arguments[_key2];
    }

    (_console = console).warn.apply(_console, ["Alpine Warning: ".concat(e)].concat(t));
  }

  function sr() {
    document.body || O("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"), B(document, "alpine:init"), B(document, "alpine:initializing"), rt(), jt(function (t) {
      return w(t, R);
    }), _e(function (t) {
      return gn(t);
    }), Kt(function (t, r) {
      re(t, r).forEach(function (n) {
        return n();
      });
    });

    var e = function e(t) {
      return !z(t.parentElement, !0);
    };

    Array.from(document.querySelectorAll(or())).filter(e).forEach(function (t) {
      w(t);
    }), B(document, "alpine:initialized");
  }

  var ht = [],
      ar = [];

  function cr() {
    return ht.map(function (e) {
      return e();
    });
  }

  function or() {
    return ht.concat(ar).map(function (e) {
      return e();
    });
  }

  function Ce(e) {
    ht.push(e);
  }

  function Re(e) {
    ar.push(e);
  }

  function z(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    return Q(e, function (r) {
      if ((t ? or() : cr()).some(function (i) {
        return r.matches(i);
      })) return !0;
    });
  }

  function Q(e, t) {
    if (!!e) {
      if (t(e)) return e;
      if (e._x_teleportBack && (e = e._x_teleportBack), !!e.parentElement) return Q(e.parentElement, t);
    }
  }

  function lr(e) {
    return cr().some(function (t) {
      return e.matches(t);
    });
  }

  function w(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : R;
    tr(function () {
      t(e, function (r, n) {
        re(r, r.attributes).forEach(function (i) {
          return i();
        }), r._x_ignore && n();
      });
    });
  }

  function gn(e) {
    R(e, function (t) {
      return Qe(t);
    });
  }

  function ie(e, t) {
    return Array.isArray(t) ? ur(e, t.join(" ")) : _typeof(t) == "object" && t !== null ? xn(e, t) : typeof t == "function" ? ie(e, t()) : ur(e, t);
  }

  function ur(e, t) {
    var r = function r(o) {
      return o.split(" ").filter(Boolean);
    },
        n = function n(o) {
      return o.split(" ").filter(function (s) {
        return !e.classList.contains(s);
      }).filter(Boolean);
    },
        i = function i(o) {
      var _e$classList;

      return (_e$classList = e.classList).add.apply(_e$classList, _toConsumableArray(o)), function () {
        var _e$classList2;

        (_e$classList2 = e.classList).remove.apply(_e$classList2, _toConsumableArray(o));
      };
    };

    return t = t === !0 ? t = "" : t || "", i(n(t));
  }

  function xn(e, t) {
    var r = function r(a) {
      return a.split(" ").filter(Boolean);
    },
        n = Object.entries(t).flatMap(function (_ref16) {
      var _ref17 = _slicedToArray(_ref16, 2),
          a = _ref17[0],
          c = _ref17[1];

      return c ? r(a) : !1;
    }).filter(Boolean),
        i = Object.entries(t).flatMap(function (_ref18) {
      var _ref19 = _slicedToArray(_ref18, 2),
          a = _ref19[0],
          c = _ref19[1];

      return c ? !1 : r(a);
    }).filter(Boolean),
        o = [],
        s = [];

    return i.forEach(function (a) {
      e.classList.contains(a) && (e.classList.remove(a), s.push(a));
    }), n.forEach(function (a) {
      e.classList.contains(a) || (e.classList.add(a), o.push(a));
    }), function () {
      s.forEach(function (a) {
        return e.classList.add(a);
      }), o.forEach(function (a) {
        return e.classList.remove(a);
      });
    };
  }

  function V(e, t) {
    return _typeof(t) == "object" && t !== null ? yn(e, t) : bn(e, t);
  }

  function yn(e, t) {
    var r = {};
    return Object.entries(t).forEach(function (_ref20) {
      var _ref21 = _slicedToArray(_ref20, 2),
          n = _ref21[0],
          i = _ref21[1];

      r[n] = e.style[n], n.startsWith("--") || (n = vn(n)), e.style.setProperty(n, i);
    }), setTimeout(function () {
      e.style.length === 0 && e.removeAttribute("style");
    }), function () {
      V(e, r);
    };
  }

  function bn(e, t) {
    var r = e.getAttribute("style", t);
    return e.setAttribute("style", t), function () {
      e.setAttribute("style", r || "");
    };
  }

  function vn(e) {
    return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  }

  function oe(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
    var r = !1;
    return function () {
      r ? t.apply(this, arguments) : (r = !0, e.apply(this, arguments));
    };
  }

  d("transition", function (e, _ref22, _ref23) {
    var t = _ref22.value,
        r = _ref22.modifiers,
        n = _ref22.expression;
    var i = _ref23.evaluate;
    typeof n == "function" && (n = i(n)), n ? wn(e, n, t) : En(e, r, t);
  });

  function wn(e, t, r) {
    fr(e, ie, ""), {
      enter: function enter(i) {
        e._x_transition.enter.during = i;
      },
      "enter-start": function enterStart(i) {
        e._x_transition.enter.start = i;
      },
      "enter-end": function enterEnd(i) {
        e._x_transition.enter.end = i;
      },
      leave: function leave(i) {
        e._x_transition.leave.during = i;
      },
      "leave-start": function leaveStart(i) {
        e._x_transition.leave.start = i;
      },
      "leave-end": function leaveEnd(i) {
        e._x_transition.leave.end = i;
      }
    }[r](t);
  }

  function En(e, t, r) {
    fr(e, V);
    var n = !t.includes("in") && !t.includes("out") && !r,
        i = n || t.includes("in") || ["enter"].includes(r),
        o = n || t.includes("out") || ["leave"].includes(r);
    t.includes("in") && !n && (t = t.filter(function (h, b) {
      return b < t.indexOf("out");
    })), t.includes("out") && !n && (t = t.filter(function (h, b) {
      return b > t.indexOf("out");
    }));
    var s = !t.includes("opacity") && !t.includes("scale"),
        a = s || t.includes("opacity"),
        c = s || t.includes("scale"),
        l = a ? 0 : 1,
        u = c ? se(t, "scale", 95) / 100 : 1,
        p = se(t, "delay", 0),
        y = se(t, "origin", "center"),
        M = "opacity, transform",
        W = se(t, "duration", 150) / 1e3,
        pe = se(t, "duration", 75) / 1e3,
        f = "cubic-bezier(0.4, 0.0, 0.2, 1)";
    i && (e._x_transition.enter.during = {
      transformOrigin: y,
      transitionDelay: p,
      transitionProperty: M,
      transitionDuration: "".concat(W, "s"),
      transitionTimingFunction: f
    }, e._x_transition.enter.start = {
      opacity: l,
      transform: "scale(".concat(u, ")")
    }, e._x_transition.enter.end = {
      opacity: 1,
      transform: "scale(1)"
    }), o && (e._x_transition.leave.during = {
      transformOrigin: y,
      transitionDelay: p,
      transitionProperty: M,
      transitionDuration: "".concat(pe, "s"),
      transitionTimingFunction: f
    }, e._x_transition.leave.start = {
      opacity: 1,
      transform: "scale(1)"
    }, e._x_transition.leave.end = {
      opacity: l,
      transform: "scale(".concat(u, ")")
    });
  }

  function fr(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    e._x_transition || (e._x_transition = {
      enter: {
        during: r,
        start: r,
        end: r
      },
      leave: {
        during: r,
        start: r,
        end: r
      },
      "in": function _in() {
        var n = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};
        var i = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
        Me(e, t, {
          during: this.enter.during,
          start: this.enter.start,
          end: this.enter.end
        }, n, i);
      },
      out: function out() {
        var n = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};
        var i = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
        Me(e, t, {
          during: this.leave.during,
          start: this.leave.start,
          end: this.leave.end
        }, n, i);
      }
    });
  }

  window.Element.prototype._x_toggleAndCascadeWithTransitions = function (e, t, r, n) {
    var i = function i() {
      document.visibilityState === "visible" ? requestAnimationFrame(r) : setTimeout(r);
    };

    if (t) {
      e._x_transition && (e._x_transition.enter || e._x_transition.leave) ? e._x_transition.enter && (Object.entries(e._x_transition.enter.during).length || Object.entries(e._x_transition.enter.start).length || Object.entries(e._x_transition.enter.end).length) ? e._x_transition["in"](r) : i() : e._x_transition ? e._x_transition["in"](r) : i();
      return;
    }

    e._x_hidePromise = e._x_transition ? new Promise(function (o, s) {
      e._x_transition.out(function () {}, function () {
        return o(n);
      }), e._x_transitioning.beforeCancel(function () {
        return s({
          isFromCancelledTransition: !0
        });
      });
    }) : Promise.resolve(n), queueMicrotask(function () {
      var o = dr(e);
      o ? (o._x_hideChildren || (o._x_hideChildren = []), o._x_hideChildren.push(e)) : queueMicrotask(function () {
        var s = function s(a) {
          var c = Promise.all([a._x_hidePromise].concat(_toConsumableArray((a._x_hideChildren || []).map(s)))).then(function (_ref24) {
            var _ref25 = _slicedToArray(_ref24, 1),
                l = _ref25[0];

            return l();
          });
          return delete a._x_hidePromise, delete a._x_hideChildren, c;
        };

        s(e)["catch"](function (a) {
          if (!a.isFromCancelledTransition) throw a;
        });
      });
    });
  };

  function dr(e) {
    var t = e.parentNode;
    if (!!t) return t._x_hidePromise ? t : dr(t);
  }

  function Me(e, t) {
    var _ref26 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
        r = _ref26.during,
        n = _ref26.start,
        i = _ref26.end;

    var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : function () {};
    var s = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : function () {};

    if (e._x_transitioning && e._x_transitioning.cancel(), Object.keys(r).length === 0 && Object.keys(n).length === 0 && Object.keys(i).length === 0) {
      o(), s();
      return;
    }

    var a, c, l;
    Sn(e, {
      start: function start() {
        a = t(e, n);
      },
      during: function during() {
        c = t(e, r);
      },
      before: o,
      end: function end() {
        a(), l = t(e, i);
      },
      after: s,
      cleanup: function cleanup() {
        c(), l();
      }
    });
  }

  function Sn(e, t) {
    var r,
        n,
        i,
        o = oe(function () {
      m(function () {
        r = !0, n || t.before(), i || (t.end(), Oe()), t.after(), e.isConnected && t.cleanup(), delete e._x_transitioning;
      });
    });
    e._x_transitioning = {
      beforeCancels: [],
      beforeCancel: function beforeCancel(s) {
        this.beforeCancels.push(s);
      },
      cancel: oe(function () {
        for (; this.beforeCancels.length;) {
          this.beforeCancels.shift()();
        }

        o();
      }),
      finish: o
    }, m(function () {
      t.start(), t.during();
    }), ir(), requestAnimationFrame(function () {
      if (r) return;
      var s = Number(getComputedStyle(e).transitionDuration.replace(/,.*/, "").replace("s", "")) * 1e3,
          a = Number(getComputedStyle(e).transitionDelay.replace(/,.*/, "").replace("s", "")) * 1e3;
      s === 0 && (s = Number(getComputedStyle(e).animationDuration.replace("s", "")) * 1e3), m(function () {
        t.before();
      }), n = !0, requestAnimationFrame(function () {
        r || (m(function () {
          t.end();
        }), Oe(), setTimeout(e._x_transitioning.finish, s + a), i = !0);
      });
    });
  }

  function se(e, t, r) {
    if (e.indexOf(t) === -1) return r;
    var n = e[e.indexOf(t) + 1];
    if (!n || t === "scale" && isNaN(n)) return r;

    if (t === "duration") {
      var i = n.match(/([0-9]+)ms/);
      if (i) return i[1];
    }

    return t === "origin" && ["top", "right", "left", "center", "bottom"].includes(e[e.indexOf(t) + 2]) ? [n, e[e.indexOf(t) + 2]].join(" ") : n;
  }

  var _t = !1;

  function D(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
    return function () {
      return _t ? t.apply(void 0, arguments) : e.apply(void 0, arguments);
    };
  }

  function pr(e, t) {
    t._x_dataStack || (t._x_dataStack = e._x_dataStack), _t = !0, On(function () {
      An(t);
    }), _t = !1;
  }

  function An(e) {
    var t = !1;
    w(e, function (n, i) {
      R(n, function (o, s) {
        if (t && lr(o)) return s();
        t = !0, i(o, s);
      });
    });
  }

  function On(e) {
    var t = K;
    Ze(function (r, n) {
      var i = t(r);
      return Y(i), function () {};
    }), e(), Ze(t);
  }

  function ae(e, t, r) {
    var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];

    switch (e._x_bindings || (e._x_bindings = A({})), e._x_bindings[t] = r, t = n.includes("camel") ? kn(t) : t, t) {
      case "value":
        Tn(e, r);
        break;

      case "style":
        Rn(e, r);
        break;

      case "class":
        Cn(e, r);
        break;

      default:
        Mn(e, t, r);
        break;
    }
  }

  function Tn(e, t) {
    if (e.type === "radio") e.attributes.value === void 0 && (e.value = t), window.fromModel && (e.checked = mr(e.value, t));else if (e.type === "checkbox") Number.isInteger(t) ? e.value = t : !Number.isInteger(t) && !Array.isArray(t) && typeof t != "boolean" && ![null, void 0].includes(t) ? e.value = String(t) : Array.isArray(t) ? e.checked = t.some(function (r) {
      return mr(r, e.value);
    }) : e.checked = !!t;else if (e.tagName === "SELECT") Nn(e, t);else {
      if (e.value === t) return;
      e.value = t;
    }
  }

  function Cn(e, t) {
    e._x_undoAddedClasses && e._x_undoAddedClasses(), e._x_undoAddedClasses = ie(e, t);
  }

  function Rn(e, t) {
    e._x_undoAddedStyles && e._x_undoAddedStyles(), e._x_undoAddedStyles = V(e, t);
  }

  function Mn(e, t, r) {
    [null, void 0, !1].includes(r) && In(t) ? e.removeAttribute(t) : (hr(t) && (r = t), Pn(e, t, r));
  }

  function Pn(e, t, r) {
    e.getAttribute(t) != r && e.setAttribute(t, r);
  }

  function Nn(e, t) {
    var r = [].concat(t).map(function (n) {
      return n + "";
    });
    Array.from(e.options).forEach(function (n) {
      n.selected = r.includes(n.value);
    });
  }

  function kn(e) {
    return e.toLowerCase().replace(/-(\w)/g, function (t, r) {
      return r.toUpperCase();
    });
  }

  function mr(e, t) {
    return e == t;
  }

  function hr(e) {
    return ["disabled", "checked", "required", "readonly", "hidden", "open", "selected", "autofocus", "itemscope", "multiple", "novalidate", "allowfullscreen", "allowpaymentrequest", "formnovalidate", "autoplay", "controls", "loop", "muted", "playsinline", "default", "ismap", "reversed", "async", "defer", "nomodule"].includes(e);
  }

  function In(e) {
    return !["aria-pressed", "aria-checked", "aria-expanded", "aria-selected"].includes(e);
  }

  function _r(e, t, r) {
    if (e._x_bindings && e._x_bindings[t] !== void 0) return e._x_bindings[t];
    var n = e.getAttribute(t);
    return n === null ? typeof r == "function" ? r() : r : hr(t) ? !![t, "true"].includes(n) : n === "" ? !0 : n;
  }

  function ke(e, t) {
    var r;
    return function () {
      var n = this,
          i = arguments,
          o = function o() {
        r = null, e.apply(n, i);
      };

      clearTimeout(r), r = setTimeout(o, t);
    };
  }

  function Ne(e, t) {
    var r;
    return function () {
      var n = this,
          i = arguments;
      r || (e.apply(n, i), r = !0, setTimeout(function () {
        return r = !1;
      }, t));
    };
  }

  function gr(e) {
    e(I);
  }

  var H = {},
      xr = !1;

  function yr(e, t) {
    if (xr || (H = A(H), xr = !0), t === void 0) return H[e];
    H[e] = t, _typeof(t) == "object" && t !== null && t.hasOwnProperty("init") && typeof t.init == "function" && H[e].init(), ye(H[e]);
  }

  function br() {
    return H;
  }

  var vr = {};

  function wr(e, t) {
    vr[e] = typeof t != "function" ? function () {
      return t;
    } : t;
  }

  function Er(e) {
    return Object.entries(vr).forEach(function (_ref27) {
      var _ref28 = _slicedToArray(_ref27, 2),
          t = _ref28[0],
          r = _ref28[1];

      Object.defineProperty(e, t, {
        get: function get() {
          return function () {
            return r.apply(void 0, arguments);
          };
        }
      });
    }), e;
  }

  var Sr = {};

  function Ar(e, t) {
    Sr[e] = t;
  }

  function Or(e, t) {
    return Object.entries(Sr).forEach(function (_ref29) {
      var _ref30 = _slicedToArray(_ref29, 2),
          r = _ref30[0],
          n = _ref30[1];

      Object.defineProperty(e, r, {
        get: function get() {
          return function () {
            return n.bind(t).apply(void 0, arguments);
          };
        },
        enumerable: !1
      });
    }), e;
  }

  var Dn = {
    get reactive() {
      return A;
    },

    get release() {
      return Y;
    },

    get effect() {
      return K;
    },

    get raw() {
      return Ye;
    },

    version: "3.10.0",
    flushAndStopDeferringMutations: Vt,
    dontAutoEvaluateFunctions: Ut,
    disableEffectScheduling: Pt,
    setReactivityEngine: It,
    closestDataStack: N,
    skipDuringClone: D,
    addRootSelector: Ce,
    addInitSelector: Re,
    addScopeToNode: C,
    deferMutations: zt,
    mapAttributes: Z,
    evaluateLater: _,
    setEvaluator: Gt,
    mergeProxies: P,
    findClosest: Q,
    closestRoot: z,
    interceptor: be,
    transition: Me,
    setStyles: V,
    mutateDom: m,
    directive: d,
    throttle: Ne,
    debounce: ke,
    evaluate: k,
    initTree: w,
    nextTick: Te,
    prefixed: E,
    prefix: Yt,
    plugin: gr,
    magic: x,
    store: yr,
    start: sr,
    clone: pr,
    bound: _r,
    $data: xe,
    data: Ar,
    bind: wr
  },
      I = Dn;

  function gt(e, t) {
    var r = Object.create(null),
        n = e.split(",");

    for (var i = 0; i < n.length; i++) {
      r[n[i]] = !0;
    }

    return t ? function (i) {
      return !!r[i.toLowerCase()];
    } : function (i) {
      return !!r[i];
    };
  }

  var ts = (_ts = {}, _defineProperty(_ts, 1, "TEXT"), _defineProperty(_ts, 2, "CLASS"), _defineProperty(_ts, 4, "STYLE"), _defineProperty(_ts, 8, "PROPS"), _defineProperty(_ts, 16, "FULL_PROPS"), _defineProperty(_ts, 32, "HYDRATE_EVENTS"), _defineProperty(_ts, 64, "STABLE_FRAGMENT"), _defineProperty(_ts, 128, "KEYED_FRAGMENT"), _defineProperty(_ts, 256, "UNKEYED_FRAGMENT"), _defineProperty(_ts, 512, "NEED_PATCH"), _defineProperty(_ts, 1024, "DYNAMIC_SLOTS"), _defineProperty(_ts, 2048, "DEV_ROOT_FRAGMENT"), _defineProperty(_ts, -1, "HOISTED"), _defineProperty(_ts, -2, "BAIL"), _ts),
      rs = (_rs = {}, _defineProperty(_rs, 1, "STABLE"), _defineProperty(_rs, 2, "DYNAMIC"), _defineProperty(_rs, 3, "FORWARDED"), _rs);
  var $n = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly";
  var ns = gt($n + ",async,autofocus,autoplay,controls,default,defer,disabled,hidden,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");
  var Tr = {};
  var xt = Object.assign;

  var Ln = Object.prototype.hasOwnProperty,
      ce = function ce(e, t) {
    return Ln.call(e, t);
  },
      $ = Array.isArray,
      le = function le(e) {
    return Cr(e) === "[object Map]";
  };

  var Fn = function Fn(e) {
    return typeof e == "string";
  },
      Pe = function Pe(e) {
    return _typeof(e) == "symbol";
  },
      ue = function ue(e) {
    return e !== null && _typeof(e) == "object";
  };

  var jn = Object.prototype.toString,
      Cr = function Cr(e) {
    return jn.call(e);
  },
      Rr = function Rr(e) {
    return Cr(e).slice(8, -1);
  };

  var Ie = function Ie(e) {
    return Fn(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e;
  };

  var De = function De(e) {
    var t = Object.create(null);
    return function (r) {
      return t[r] || (t[r] = e(r));
    };
  },
      Kn = /-(\w)/g,
      is = De(function (e) {
    return e.replace(Kn, function (t, r) {
      return r ? r.toUpperCase() : "";
    });
  }),
      Bn = /\B([A-Z])/g,
      os = De(function (e) {
    return e.replace(Bn, "-$1").toLowerCase();
  }),
      zn = De(function (e) {
    return e.charAt(0).toUpperCase() + e.slice(1);
  }),
      ss = De(function (e) {
    return e ? "on".concat(zn(e)) : "";
  }),
      yt = function yt(e, t) {
    return e !== t && (e === e || t === t);
  };

  var bt = new WeakMap(),
      fe = [],
      q,
      U = Symbol(""),
      vt = Symbol("");

  function Vn(e) {
    return e && e._isEffect === !0;
  }

  function Mr(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Tr;
    Vn(e) && (e = e.raw);
    var r = Hn(e, t);
    return t.lazy || r(), r;
  }

  function Nr(e) {
    e.active && (kr(e), e.options.onStop && e.options.onStop(), e.active = !1);
  }

  var qn = 0;

  function Hn(e, t) {
    var r = function r() {
      if (!r.active) return e();

      if (!fe.includes(r)) {
        kr(r);

        try {
          return Un(), fe.push(r), q = r, e();
        } finally {
          fe.pop(), Pr(), q = fe[fe.length - 1];
        }
      }
    };

    return r.id = qn++, r.allowRecurse = !!t.allowRecurse, r._isEffect = !0, r.active = !0, r.raw = e, r.deps = [], r.options = t, r;
  }

  function kr(e) {
    var t = e.deps;

    if (t.length) {
      for (var r = 0; r < t.length; r++) {
        t[r]["delete"](e);
      }

      t.length = 0;
    }
  }

  var X = !0,
      wt = [];

  function Wn() {
    wt.push(X), X = !1;
  }

  function Un() {
    wt.push(X), X = !0;
  }

  function Pr() {
    var e = wt.pop();
    X = e === void 0 ? !0 : e;
  }

  function T(e, t, r) {
    if (!X || q === void 0) return;
    var n = bt.get(e);
    n || bt.set(e, n = new Map());
    var i = n.get(r);
    i || n.set(r, i = new Set()), i.has(q) || (i.add(q), q.deps.push(i));
  }

  function L(e, t, r, n, i, o) {
    var s = bt.get(e);
    if (!s) return;

    var a = new Set(),
        c = function c(u) {
      u && u.forEach(function (p) {
        (p !== q || p.allowRecurse) && a.add(p);
      });
    };

    if (t === "clear") s.forEach(c);else if (r === "length" && $(e)) s.forEach(function (u, p) {
      (p === "length" || p >= n) && c(u);
    });else switch (r !== void 0 && c(s.get(r)), t) {
      case "add":
        $(e) ? Ie(r) && c(s.get("length")) : (c(s.get(U)), le(e) && c(s.get(vt)));
        break;

      case "delete":
        $(e) || (c(s.get(U)), le(e) && c(s.get(vt)));
        break;

      case "set":
        le(e) && c(s.get(U));
        break;
    }

    var l = function l(u) {
      u.options.scheduler ? u.options.scheduler(u) : u();
    };

    a.forEach(l);
  }

  var Gn = gt("__proto__,__v_isRef,__isVue"),
      Ir = new Set(Object.getOwnPropertyNames(Symbol).map(function (e) {
    return Symbol[e];
  }).filter(Pe)),
      Yn = $e(),
      Jn = $e(!1, !0),
      Zn = $e(!0),
      Qn = $e(!0, !0),
      Le = {};
  ["includes", "indexOf", "lastIndexOf"].forEach(function (e) {
    var t = Array.prototype[e];

    Le[e] = function () {
      var n = g(this);

      for (var o = 0, s = this.length; o < s; o++) {
        T(n, "get", o + "");
      }

      for (var _len3 = arguments.length, r = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        r[_key3] = arguments[_key3];
      }

      var i = t.apply(n, r);
      return i === -1 || i === !1 ? t.apply(n, r.map(g)) : i;
    };
  });
  ["push", "pop", "shift", "unshift", "splice"].forEach(function (e) {
    var t = Array.prototype[e];

    Le[e] = function () {
      Wn();

      for (var _len4 = arguments.length, r = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        r[_key4] = arguments[_key4];
      }

      var n = t.apply(this, r);
      return Pr(), n;
    };
  });

  function $e() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    return function (n, i, o) {
      if (i === "__v_isReactive") return !e;
      if (i === "__v_isReadonly") return e;
      if (i === "__v_raw" && o === (e ? t ? ei : $r : t ? Xn : Dr).get(n)) return n;
      var s = $(n);
      if (!e && s && ce(Le, i)) return Reflect.get(Le, i, o);
      var a = Reflect.get(n, i, o);
      return (Pe(i) ? Ir.has(i) : Gn(i)) || (e || T(n, "get", i), t) ? a : Et(a) ? !s || !Ie(i) ? a.value : a : ue(a) ? e ? Lr(a) : Fe(a) : a;
    };
  }

  var ti = Fr(),
      ri = Fr(!0);

  function Fr() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    return function (r, n, i, o) {
      var s = r[n];
      if (!e && (i = g(i), s = g(s), !$(r) && Et(s) && !Et(i))) return s.value = i, !0;
      var a = $(r) && Ie(n) ? Number(n) < r.length : ce(r, n),
          c = Reflect.set(r, n, i, o);
      return r === g(o) && (a ? yt(i, s) && L(r, "set", n, i, s) : L(r, "add", n, i)), c;
    };
  }

  function ni(e, t) {
    var r = ce(e, t),
        n = e[t],
        i = Reflect.deleteProperty(e, t);
    return i && r && L(e, "delete", t, void 0, n), i;
  }

  function ii(e, t) {
    var r = Reflect.has(e, t);
    return (!Pe(t) || !Ir.has(t)) && T(e, "has", t), r;
  }

  function oi(e) {
    return T(e, "iterate", $(e) ? "length" : U), Reflect.ownKeys(e);
  }

  var jr = {
    get: Yn,
    set: ti,
    deleteProperty: ni,
    has: ii,
    ownKeys: oi
  },
      Kr = {
    get: Zn,
    set: function set(e, t) {
      return !0;
    },
    deleteProperty: function deleteProperty(e, t) {
      return !0;
    }
  },
      ps = xt({}, jr, {
    get: Jn,
    set: ri
  }),
      ms = xt({}, Kr, {
    get: Qn
  }),
      St = function St(e) {
    return ue(e) ? Fe(e) : e;
  },
      At = function At(e) {
    return ue(e) ? Lr(e) : e;
  },
      Ot = function Ot(e) {
    return e;
  },
      je = function je(e) {
    return Reflect.getPrototypeOf(e);
  };

  function Ke(e, t) {
    var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
    var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
    e = e.__v_raw;
    var i = g(e),
        o = g(t);
    t !== o && !r && T(i, "get", t), !r && T(i, "get", o);

    var _je = je(i),
        s = _je.has,
        a = n ? Ot : r ? At : St;

    if (s.call(i, t)) return a(e.get(t));
    if (s.call(i, o)) return a(e.get(o));
    e !== i && e.get(t);
  }

  function Be(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    var r = this.__v_raw,
        n = g(r),
        i = g(e);
    return e !== i && !t && T(n, "has", e), !t && T(n, "has", i), e === i ? r.has(e) : r.has(e) || r.has(i);
  }

  function ze(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    return e = e.__v_raw, !t && T(g(e), "iterate", U), Reflect.get(e, "size", e);
  }

  function Br(e) {
    e = g(e);
    var t = g(this);
    return je(t).has.call(t, e) || (t.add(e), L(t, "add", e, e)), this;
  }

  function zr(e, t) {
    t = g(t);

    var r = g(this),
        _je2 = je(r),
        n = _je2.has,
        i = _je2.get,
        o = n.call(r, e);

    o || (e = g(e), o = n.call(r, e));
    var s = i.call(r, e);
    return r.set(e, t), o ? yt(t, s) && L(r, "set", e, t, s) : L(r, "add", e, t), this;
  }

  function Vr(e) {
    var t = g(this),
        _je3 = je(t),
        r = _je3.has,
        n = _je3.get,
        i = r.call(t, e);

    i || (e = g(e), i = r.call(t, e));
    var o = n ? n.call(t, e) : void 0,
        s = t["delete"](e);
    return i && L(t, "delete", e, void 0, o), s;
  }

  function Hr() {
    var e = g(this),
        t = e.size !== 0,
        r = void 0,
        n = e.clear();
    return t && L(e, "clear", void 0, void 0, r), n;
  }

  function Ve(e, t) {
    return function (n, i) {
      var o = this,
          s = o.__v_raw,
          a = g(s),
          c = t ? Ot : e ? At : St;
      return !e && T(a, "iterate", U), s.forEach(function (l, u) {
        return n.call(i, c(l), c(u), o);
      });
    };
  }

  function He(e, t, r) {
    return function () {
      var i = this.__v_raw,
          o = g(i),
          s = le(o),
          a = e === "entries" || e === Symbol.iterator && s,
          c = e === "keys" && s,
          l = i[e].apply(i, arguments),
          u = r ? Ot : t ? At : St;
      return !t && T(o, "iterate", c ? vt : U), _defineProperty({
        next: function next() {
          var _l$next = l.next(),
              p = _l$next.value,
              y = _l$next.done;

          return y ? {
            value: p,
            done: y
          } : {
            value: a ? [u(p[0]), u(p[1])] : u(p),
            done: y
          };
        }
      }, Symbol.iterator, function () {
        return this;
      });
    };
  }

  function F(e) {
    return function () {
      return e === "delete" ? !1 : this;
    };
  }

  var qr = {
    get: function get(e) {
      return Ke(this, e);
    },

    get size() {
      return ze(this);
    },

    has: Be,
    add: Br,
    set: zr,
    "delete": Vr,
    clear: Hr,
    forEach: Ve(!1, !1)
  },
      Ur = {
    get: function get(e) {
      return Ke(this, e, !1, !0);
    },

    get size() {
      return ze(this);
    },

    has: Be,
    add: Br,
    set: zr,
    "delete": Vr,
    clear: Hr,
    forEach: Ve(!1, !0)
  },
      Wr = {
    get: function get(e) {
      return Ke(this, e, !0);
    },

    get size() {
      return ze(this, !0);
    },

    has: function has(e) {
      return Be.call(this, e, !0);
    },
    add: F("add"),
    set: F("set"),
    "delete": F("delete"),
    clear: F("clear"),
    forEach: Ve(!0, !1)
  },
      Gr = {
    get: function get(e) {
      return Ke(this, e, !0, !0);
    },

    get size() {
      return ze(this, !0);
    },

    has: function has(e) {
      return Be.call(this, e, !0);
    },
    add: F("add"),
    set: F("set"),
    "delete": F("delete"),
    clear: F("clear"),
    forEach: Ve(!0, !0)
  },
      si = ["keys", "values", "entries", Symbol.iterator];
  si.forEach(function (e) {
    qr[e] = He(e, !1, !1), Wr[e] = He(e, !0, !1), Ur[e] = He(e, !1, !0), Gr[e] = He(e, !0, !0);
  });

  function qe(e, t) {
    var r = t ? e ? Gr : Ur : e ? Wr : qr;
    return function (n, i, o) {
      return i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(ce(r, i) && i in n ? r : n, i, o);
    };
  }

  var ai = {
    get: qe(!1, !1)
  },
      hs = {
    get: qe(!1, !0)
  },
      ci = {
    get: qe(!0, !1)
  },
      _s = {
    get: qe(!0, !0)
  };
  var Dr = new WeakMap(),
      Xn = new WeakMap(),
      $r = new WeakMap(),
      ei = new WeakMap();

  function li(e) {
    switch (e) {
      case "Object":
      case "Array":
        return 1;

      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;

      default:
        return 0;
    }
  }

  function ui(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : li(Rr(e));
  }

  function Fe(e) {
    return e && e.__v_isReadonly ? e : Yr(e, !1, jr, ai, Dr);
  }

  function Lr(e) {
    return Yr(e, !0, Kr, ci, $r);
  }

  function Yr(e, t, r, n, i) {
    if (!ue(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
    var o = i.get(e);
    if (o) return o;
    var s = ui(e);
    if (s === 0) return e;
    var a = new Proxy(e, s === 2 ? n : r);
    return i.set(e, a), a;
  }

  function g(e) {
    return e && g(e.__v_raw) || e;
  }

  function Et(e) {
    return Boolean(e && e.__v_isRef === !0);
  }

  x("nextTick", function () {
    return Te;
  });
  x("dispatch", function (e) {
    return B.bind(B, e);
  });
  x("watch", function (e, _ref32) {
    var t = _ref32.evaluateLater,
        r = _ref32.effect;
    return function (n, i) {
      var o = t(n),
          s = !0,
          a,
          c = r(function () {
        return o(function (l) {
          JSON.stringify(l), s ? a = l : queueMicrotask(function () {
            i(l, a), a = l;
          }), s = !1;
        });
      });

      e._x_effects["delete"](c);
    };
  });
  x("store", br);
  x("data", function (e) {
    return xe(e);
  });
  x("root", function (e) {
    return z(e);
  });
  x("refs", function (e) {
    return e._x_refs_proxy || (e._x_refs_proxy = P(fi(e))), e._x_refs_proxy;
  });

  function fi(e) {
    var t = [],
        r = e;

    for (; r;) {
      r._x_refs && t.push(r._x_refs), r = r.parentNode;
    }

    return t;
  }

  var Tt = {};

  function Ct(e) {
    return Tt[e] || (Tt[e] = 0), ++Tt[e];
  }

  function Jr(e, t) {
    return Q(e, function (r) {
      if (r._x_ids && r._x_ids[t]) return !0;
    });
  }

  function Zr(e, t) {
    e._x_ids || (e._x_ids = {}), e._x_ids[t] || (e._x_ids[t] = Ct(t));
  }

  x("id", function (e) {
    return function (t) {
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      var n = Jr(e, t),
          i = n ? n._x_ids[t] : Ct(t);
      return r ? "".concat(t, "-").concat(i, "-").concat(r) : "".concat(t, "-").concat(i);
    };
  });
  x("el", function (e) {
    return e;
  });
  Qr("Focus", "focus", "focus");
  Qr("Persist", "persist", "persist");

  function Qr(e, t, r) {
    x(t, function (n) {
      return O("You can't use [$".concat(directiveName, "] without first installing the \"").concat(e, "\" plugin here: https://alpinejs.dev/plugins/").concat(r), n);
    });
  }

  d("modelable", function (e, _ref33, _ref34) {
    var t = _ref33.expression;
    var r = _ref34.effect,
        n = _ref34.evaluateLater;

    var i = n(t),
        o = function o() {
      var l;
      return i(function (u) {
        return l = u;
      }), l;
    },
        s = n("".concat(t, " = __placeholder")),
        a = function a(l) {
      return s(function () {}, {
        scope: {
          __placeholder: l
        }
      });
    },
        c = o();

    a(c), queueMicrotask(function () {
      if (!e._x_model) return;

      e._x_removeModelListeners["default"]();

      var l = e._x_model.get,
          u = e._x_model.set;
      r(function () {
        return a(l());
      }), r(function () {
        return u(o());
      });
    });
  });
  d("teleport", function (e, _ref35, _ref36) {
    var t = _ref35.expression;
    var r = _ref36.cleanup;
    e.tagName.toLowerCase() !== "template" && O("x-teleport can only be used on a <template> tag", e);
    var n = document.querySelector(t);
    n || O("Cannot find x-teleport element for selector: \"".concat(t, "\""));
    var i = e.content.cloneNode(!0).firstElementChild;
    e._x_teleport = i, i._x_teleportBack = e, e._x_forwardEvents && e._x_forwardEvents.forEach(function (o) {
      i.addEventListener(o, function (s) {
        s.stopPropagation(), e.dispatchEvent(new s.constructor(s.type, s));
      });
    }), C(i, {}, e), m(function () {
      n.appendChild(i), w(i), i._x_ignore = !0;
    }), r(function () {
      return i.remove();
    });
  });

  var Xr = function Xr() {};

  Xr.inline = function (e, _ref37, _ref38) {
    var t = _ref37.modifiers;
    var r = _ref38.cleanup;
    t.includes("self") ? e._x_ignoreSelf = !0 : e._x_ignore = !0, r(function () {
      t.includes("self") ? delete e._x_ignoreSelf : delete e._x_ignore;
    });
  };

  d("ignore", Xr);
  d("effect", function (e, _ref39, _ref40) {
    var t = _ref39.expression;
    var r = _ref40.effect;
    return r(_(e, t));
  });

  function de(e, t, r, n) {
    var i = e,
        o = function o(c) {
      return n(c);
    },
        s = {},
        a = function a(c, l) {
      return function (u) {
        return l(c, u);
      };
    };

    if (r.includes("dot") && (t = di(t)), r.includes("camel") && (t = pi(t)), r.includes("passive") && (s.passive = !0), r.includes("capture") && (s.capture = !0), r.includes("window") && (i = window), r.includes("document") && (i = document), r.includes("prevent") && (o = a(o, function (c, l) {
      l.preventDefault(), c(l);
    })), r.includes("stop") && (o = a(o, function (c, l) {
      l.stopPropagation(), c(l);
    })), r.includes("self") && (o = a(o, function (c, l) {
      l.target === e && c(l);
    })), (r.includes("away") || r.includes("outside")) && (i = document, o = a(o, function (c, l) {
      e.contains(l.target) || l.target.isConnected !== !1 && (e.offsetWidth < 1 && e.offsetHeight < 1 || e._x_isShown !== !1 && c(l));
    })), r.includes("once") && (o = a(o, function (c, l) {
      c(l), i.removeEventListener(t, o, s);
    })), o = a(o, function (c, l) {
      mi(t) && hi(l, r) || c(l);
    }), r.includes("debounce")) {
      var c = r[r.indexOf("debounce") + 1] || "invalid-wait",
          l = Rt(c.split("ms")[0]) ? Number(c.split("ms")[0]) : 250;
      o = ke(o, l);
    }

    if (r.includes("throttle")) {
      var _c = r[r.indexOf("throttle") + 1] || "invalid-wait",
          _l = Rt(_c.split("ms")[0]) ? Number(_c.split("ms")[0]) : 250;

      o = Ne(o, _l);
    }

    return i.addEventListener(t, o, s), function () {
      i.removeEventListener(t, o, s);
    };
  }

  function di(e) {
    return e.replace(/-/g, ".");
  }

  function pi(e) {
    return e.toLowerCase().replace(/-(\w)/g, function (t, r) {
      return r.toUpperCase();
    });
  }

  function Rt(e) {
    return !Array.isArray(e) && !isNaN(e);
  }

  function _i(e) {
    return e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[_\s]/, "-").toLowerCase();
  }

  function mi(e) {
    return ["keydown", "keyup"].includes(e);
  }

  function hi(e, t) {
    var r = t.filter(function (o) {
      return !["window", "document", "prevent", "stop", "once"].includes(o);
    });

    if (r.includes("debounce")) {
      var o = r.indexOf("debounce");
      r.splice(o, Rt((r[o + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1);
    }

    if (r.length === 0 || r.length === 1 && en(e.key).includes(r[0])) return !1;
    var i = ["ctrl", "shift", "alt", "meta", "cmd", "super"].filter(function (o) {
      return r.includes(o);
    });
    return r = r.filter(function (o) {
      return !i.includes(o);
    }), !(i.length > 0 && i.filter(function (s) {
      return (s === "cmd" || s === "super") && (s = "meta"), e["".concat(s, "Key")];
    }).length === i.length && en(e.key).includes(r[0]));
  }

  function en(e) {
    if (!e) return [];
    e = _i(e);
    var t = {
      ctrl: "control",
      slash: "/",
      space: "-",
      spacebar: "-",
      cmd: "meta",
      esc: "escape",
      up: "arrow-up",
      down: "arrow-down",
      left: "arrow-left",
      right: "arrow-right",
      period: ".",
      equal: "="
    };
    return t[e] = e, Object.keys(t).map(function (r) {
      if (t[r] === e) return r;
    }).filter(function (r) {
      return r;
    });
  }

  d("model", function (e, _ref41, _ref42) {
    var t = _ref41.modifiers,
        r = _ref41.expression;
    var n = _ref42.effect,
        i = _ref42.cleanup;

    var o = _(e, r),
        s = "".concat(r, " = rightSideOfExpression($event, ").concat(r, ")"),
        a = _(e, s);

    var c = e.tagName.toLowerCase() === "select" || ["checkbox", "radio"].includes(e.type) || t.includes("lazy") ? "change" : "input";
    var l = gi(e, t, r),
        u = de(e, c, t, function (y) {
      a(function () {}, {
        scope: {
          $event: y,
          rightSideOfExpression: l
        }
      });
    });
    e._x_removeModelListeners || (e._x_removeModelListeners = {}), e._x_removeModelListeners["default"] = u, i(function () {
      return e._x_removeModelListeners["default"]();
    });

    var p = _(e, "".concat(r, " = __placeholder"));

    e._x_model = {
      get: function get() {
        var y;
        return o(function (M) {
          return y = M;
        }), y;
      },
      set: function set(y) {
        p(function () {}, {
          scope: {
            __placeholder: y
          }
        });
      }
    }, e._x_forceModelUpdate = function () {
      o(function (y) {
        y === void 0 && r.match(/\./) && (y = ""), window.fromModel = !0, m(function () {
          return ae(e, "value", y);
        }), delete window.fromModel;
      });
    }, n(function () {
      t.includes("unintrusive") && document.activeElement.isSameNode(e) || e._x_forceModelUpdate();
    });
  });

  function gi(e, t, r) {
    return e.type === "radio" && m(function () {
      e.hasAttribute("name") || e.setAttribute("name", r);
    }), function (n, i) {
      return m(function () {
        if (n instanceof CustomEvent && n.detail !== void 0) return n.detail || n.target.value;
        if (e.type === "checkbox") {
          if (Array.isArray(i)) {
            var o = t.includes("number") ? Mt(n.target.value) : n.target.value;
            return n.target.checked ? i.concat([o]) : i.filter(function (s) {
              return !xi(s, o);
            });
          } else return n.target.checked;
        } else {
          if (e.tagName.toLowerCase() === "select" && e.multiple) return t.includes("number") ? Array.from(n.target.selectedOptions).map(function (o) {
            var s = o.value || o.text;
            return Mt(s);
          }) : Array.from(n.target.selectedOptions).map(function (o) {
            return o.value || o.text;
          });
          {
            var _o = n.target.value;
            return t.includes("number") ? Mt(_o) : t.includes("trim") ? _o.trim() : _o;
          }
        }
      });
    };
  }

  function Mt(e) {
    var t = e ? parseFloat(e) : null;
    return yi(t) ? t : e;
  }

  function xi(e, t) {
    return e == t;
  }

  function yi(e) {
    return !Array.isArray(e) && !isNaN(e);
  }

  d("cloak", function (e) {
    return queueMicrotask(function () {
      return m(function () {
        return e.removeAttribute(E("cloak"));
      });
    });
  });
  Re(function () {
    return "[".concat(E("init"), "]");
  });
  d("init", D(function (e, _ref43, _ref44) {
    var t = _ref43.expression;
    var r = _ref44.evaluate;
    return typeof t == "string" ? !!t.trim() && r(t, {}, !1) : r(t, {}, !1);
  }));
  d("text", function (e, _ref45, _ref46) {
    var t = _ref45.expression;
    var r = _ref46.effect,
        n = _ref46.evaluateLater;
    var i = n(t);
    r(function () {
      i(function (o) {
        m(function () {
          e.textContent = o;
        });
      });
    });
  });
  d("html", function (e, _ref47, _ref48) {
    var t = _ref47.expression;
    var r = _ref48.effect,
        n = _ref48.evaluateLater;
    var i = n(t);
    r(function () {
      i(function (o) {
        m(function () {
          e.innerHTML = o, e._x_ignoreSelf = !0, w(e), delete e._x_ignoreSelf;
        });
      });
    });
  });
  Z(Ee(":", Se(E("bind:"))));
  d("bind", function (e, _ref49, _ref50) {
    var t = _ref49.value,
        r = _ref49.modifiers,
        n = _ref49.expression,
        i = _ref49.original;
    var o = _ref50.effect;
    if (!t) return bi(e, n, i, o);
    if (t === "key") return vi(e, n);

    var s = _(e, n);

    o(function () {
      return s(function (a) {
        a === void 0 && n.match(/\./) && (a = ""), m(function () {
          return ae(e, t, a, r);
        });
      });
    });
  });

  function bi(e, t, r, n) {
    var i = {};
    Er(i);

    var o = _(e, t),
        s = [];

    for (; s.length;) {
      s.pop()();
    }

    o(function (a) {
      var c = Object.entries(a).map(function (_ref51) {
        var _ref52 = _slicedToArray(_ref51, 2),
            u = _ref52[0],
            p = _ref52[1];

        return {
          name: u,
          value: p
        };
      }),
          l = Xt(c);
      c = c.map(function (u) {
        return l.find(function (p) {
          return p.name === u.name;
        }) ? {
          name: "x-bind:".concat(u.name),
          value: "\"".concat(u.value, "\"")
        } : u;
      }), re(e, c, r).map(function (u) {
        s.push(u.runCleanups), u();
      });
    }, {
      scope: i
    });
  }

  function vi(e, t) {
    e._x_keyExpression = t;
  }

  Ce(function () {
    return "[".concat(E("data"), "]");
  });
  d("data", D(function (e, _ref53, _ref54) {
    var t = _ref53.expression;
    var r = _ref54.cleanup;
    t = t === "" ? "{}" : t;
    var n = {};
    te(n, e);
    var i = {};
    Or(i, n);
    var o = k(e, t, {
      scope: i
    });
    o === void 0 && (o = {}), te(o, e);
    var s = A(o);
    ye(s);
    var a = C(e, s);
    s.init && k(e, s.init), r(function () {
      s.destroy && k(e, s.destroy), a();
    });
  }));
  d("show", function (e, _ref55, _ref56) {
    var t = _ref55.modifiers,
        r = _ref55.expression;
    var n = _ref56.effect;

    var i = _(e, r);

    e._x_doHide || (e._x_doHide = function () {
      m(function () {
        return e.style.display = "none";
      });
    }), e._x_doShow || (e._x_doShow = function () {
      m(function () {
        e.style.length === 1 && e.style.display === "none" ? e.removeAttribute("style") : e.style.removeProperty("display");
      });
    });

    var o = function o() {
      e._x_doHide(), e._x_isShown = !1;
    },
        s = function s() {
      e._x_doShow(), e._x_isShown = !0;
    },
        a = function a() {
      return setTimeout(s);
    },
        c = oe(function (p) {
      return p ? s() : o();
    }, function (p) {
      typeof e._x_toggleAndCascadeWithTransitions == "function" ? e._x_toggleAndCascadeWithTransitions(e, p, s, o) : p ? a() : o();
    }),
        l,
        u = !0;

    n(function () {
      return i(function (p) {
        !u && p === l || (t.includes("immediate") && (p ? a() : o()), c(p), l = p, u = !1);
      });
    });
  });
  d("for", function (e, _ref57, _ref58) {
    var t = _ref57.expression;
    var r = _ref58.effect,
        n = _ref58.cleanup;

    var i = Ei(t),
        o = _(e, i.items),
        s = _(e, e._x_keyExpression || "index");

    e._x_prevKeys = [], e._x_lookup = {}, r(function () {
      return wi(e, i, o, s);
    }), n(function () {
      Object.values(e._x_lookup).forEach(function (a) {
        return a.remove();
      }), delete e._x_prevKeys, delete e._x_lookup;
    });
  });

  function wi(e, t, r, n) {
    var i = function i(s) {
      return _typeof(s) == "object" && !Array.isArray(s);
    },
        o = e;

    r(function (s) {
      Si(s) && s >= 0 && (s = Array.from(Array(s).keys(), function (f) {
        return f + 1;
      })), s === void 0 && (s = []);
      var a = e._x_lookup,
          c = e._x_prevKeys,
          l = [],
          u = [];
      if (i(s)) s = Object.entries(s).map(function (_ref59) {
        var _ref60 = _slicedToArray(_ref59, 2),
            f = _ref60[0],
            h = _ref60[1];

        var b = tn(t, h, f, s);
        n(function (v) {
          return u.push(v);
        }, {
          scope: _objectSpread({
            index: f
          }, b)
        }), l.push(b);
      });else for (var f = 0; f < s.length; f++) {
        var h = tn(t, s[f], f, s);
        n(function (b) {
          return u.push(b);
        }, {
          scope: _objectSpread({
            index: f
          }, h)
        }), l.push(h);
      }
      var p = [],
          y = [],
          M = [],
          W = [];

      for (var _f = 0; _f < c.length; _f++) {
        var _h = c[_f];
        u.indexOf(_h) === -1 && M.push(_h);
      }

      c = c.filter(function (f) {
        return !M.includes(f);
      });
      var pe = "template";

      for (var _f2 = 0; _f2 < u.length; _f2++) {
        var _h2 = u[_f2],
            b = c.indexOf(_h2);
        if (b === -1) c.splice(_f2, 0, _h2), p.push([pe, _f2]);else if (b !== _f2) {
          var v = c.splice(_f2, 1)[0],
              S = c.splice(b - 1, 1)[0];
          c.splice(_f2, 0, S), c.splice(b, 0, v), y.push([v, S]);
        } else W.push(_h2);
        pe = _h2;
      }

      for (var _f3 = 0; _f3 < M.length; _f3++) {
        var _h3 = M[_f3];
        a[_h3]._x_effects && a[_h3]._x_effects.forEach(he), a[_h3].remove(), a[_h3] = null, delete a[_h3];
      }

      var _loop3 = function _loop3(_f4) {
        var _y$_f = _slicedToArray(y[_f4], 2),
            h = _y$_f[0],
            b = _y$_f[1],
            v = a[h],
            S = a[b],
            G = document.createElement("div");

        m(function () {
          S.after(G), v.after(S), S._x_currentIfEl && S.after(S._x_currentIfEl), G.before(v), v._x_currentIfEl && v.after(v._x_currentIfEl), G.remove();
        }), ot(S, l[u.indexOf(b)]);
      };

      for (var _f4 = 0; _f4 < y.length; _f4++) {
        _loop3(_f4);
      }

      var _loop4 = function _loop4(_f5) {
        var _p$_f = _slicedToArray(p[_f5], 2),
            h = _p$_f[0],
            b = _p$_f[1],
            v = h === "template" ? o : a[h];

        v._x_currentIfEl && (v = v._x_currentIfEl);
        var S = l[b],
            G = u[b],
            me = document.importNode(o.content, !0).firstElementChild;
        C(me, A(S), o), m(function () {
          v.after(me), w(me);
        }), _typeof(G) == "object" && O("x-for key cannot be an object, it must be a string or an integer", o), a[G] = me;
      };

      for (var _f5 = 0; _f5 < p.length; _f5++) {
        _loop4(_f5);
      }

      for (var _f6 = 0; _f6 < W.length; _f6++) {
        ot(a[W[_f6]], l[u.indexOf(W[_f6])]);
      }

      o._x_prevKeys = u;
    });
  }

  function Ei(e) {
    var t = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/,
        r = /^\s*\(|\)\s*$/g,
        n = /([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,
        i = e.match(n);
    if (!i) return;
    var o = {};
    o.items = i[2].trim();
    var s = i[1].replace(r, "").trim(),
        a = s.match(t);
    return a ? (o.item = s.replace(t, "").trim(), o.index = a[1].trim(), a[2] && (o.collection = a[2].trim())) : o.item = s, o;
  }

  function tn(e, t, r, n) {
    var i = {};
    return /^\[.*\]$/.test(e.item) && Array.isArray(t) ? e.item.replace("[", "").replace("]", "").split(",").map(function (s) {
      return s.trim();
    }).forEach(function (s, a) {
      i[s] = t[a];
    }) : /^\{.*\}$/.test(e.item) && !Array.isArray(t) && _typeof(t) == "object" ? e.item.replace("{", "").replace("}", "").split(",").map(function (s) {
      return s.trim();
    }).forEach(function (s) {
      i[s] = t[s];
    }) : i[e.item] = t, e.index && (i[e.index] = r), e.collection && (i[e.collection] = n), i;
  }

  function Si(e) {
    return !Array.isArray(e) && !isNaN(e);
  }

  function rn() {}

  rn.inline = function (e, _ref61, _ref62) {
    var t = _ref61.expression;
    var r = _ref62.cleanup;
    var n = z(e);
    n._x_refs || (n._x_refs = {}), n._x_refs[t] = e, r(function () {
      return delete n._x_refs[t];
    });
  };

  d("ref", rn);
  d("if", function (e, _ref63, _ref64) {
    var t = _ref63.expression;
    var r = _ref64.effect,
        n = _ref64.cleanup;

    var i = _(e, t),
        o = function o() {
      if (e._x_currentIfEl) return e._x_currentIfEl;
      var a = e.content.cloneNode(!0).firstElementChild;
      return C(a, {}, e), m(function () {
        e.after(a), w(a);
      }), e._x_currentIfEl = a, e._x_undoIf = function () {
        R(a, function (c) {
          c._x_effects && c._x_effects.forEach(he);
        }), a.remove(), delete e._x_currentIfEl;
      }, a;
    },
        s = function s() {
      !e._x_undoIf || (e._x_undoIf(), delete e._x_undoIf);
    };

    r(function () {
      return i(function (a) {
        a ? o() : s();
      });
    }), n(function () {
      return e._x_undoIf && e._x_undoIf();
    });
  });
  d("id", function (e, _ref65, _ref66) {
    var t = _ref65.expression;
    var r = _ref66.evaluate;
    r(t).forEach(function (i) {
      return Zr(e, i);
    });
  });
  Z(Ee("@", Se(E("on:"))));
  d("on", D(function (e, _ref67, _ref68) {
    var t = _ref67.value,
        r = _ref67.modifiers,
        n = _ref67.expression;
    var i = _ref68.cleanup;
    var o = n ? _(e, n) : function () {};
    e.tagName.toLowerCase() === "template" && (e._x_forwardEvents || (e._x_forwardEvents = []), e._x_forwardEvents.includes(t) || e._x_forwardEvents.push(t));
    var s = de(e, t, r, function (a) {
      o(function () {}, {
        scope: {
          $event: a
        },
        params: [a]
      });
    });
    i(function () {
      return s();
    });
  }));
  Ue("Collapse", "collapse", "collapse");
  Ue("Intersect", "intersect", "intersect");
  Ue("Focus", "trap", "focus");
  Ue("Mask", "mask", "mask");

  function Ue(e, t, r) {
    d(t, function (n) {
      return O("You can't use [x-".concat(t, "] without first installing the \"").concat(e, "\" plugin here: https://alpinejs.dev/plugins/").concat(r), n);
    });
  }

  I.setEvaluator(ct);
  I.setReactivityEngine({
    reactive: Fe,
    effect: Mr,
    release: Nr,
    raw: g
  });
  var kt = I;
  window.Alpine = kt;
  queueMicrotask(function () {
    kt.start();
  });
})();
/******/ })()
;