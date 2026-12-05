var LS = Object.create, lg = Object.defineProperty, qS = Object.getOwnPropertyDescriptor, kS = Object.getOwnPropertyNames, YS = Object.getPrototypeOf, ug = Object.prototype.hasOwnProperty, Ln = (n, r) => () => (r || (n((r = { exports: {} }).exports, r, r.exports), n = null), r.exports), GS = (n, r, u, o) => {
  if (r && typeof r == "object" || typeof r == "function")
    for (let s of kS(r))
      !ug.call(n, s) && s !== u && (o = qS(r, s), lg(n, s, {
        get: o && o.get && !o.configurable ? o.get : () => r[s],
        enumerable: !o || o.enumerable
      }));
  return n;
}, hc = (n, r, u) => (u = n != null ? LS(YS(n)) : {}, GS(r || !n || !n.__esModule || !ug.call(n, "default") ? lg(u, "default", {
  value: n,
  enumerable: !0
}) : u, n)), XS = /* @__PURE__ */ Ln(((n) => {
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), u = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), b = /* @__PURE__ */ Symbol.for("react.memo"), S = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), N = /* @__PURE__ */ Symbol.for("react.view_transition"), j = Symbol.iterator;
  function B(T) {
    return T === null || typeof T != "object" ? null : (T = j && T[j] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var P = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, J = Object.assign, ee = {};
  function L(T, I, he) {
    this.props = T, this.context = I, this.refs = ee, this.updater = he || P;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(T, I) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, I, "setState");
  }, L.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function pe() {
  }
  pe.prototype = L.prototype;
  function te(T, I, he) {
    this.props = T, this.context = I, this.refs = ee, this.updater = he || P;
  }
  var K = te.prototype = new pe();
  K.constructor = te, J(K, L.prototype), K.isPureReactComponent = !0;
  var be = Array.isArray;
  function ve() {
  }
  var ge = {
    H: null,
    A: null,
    T: null,
    S: null
  }, we = Object.prototype.hasOwnProperty;
  function ne(T, I, he) {
    var Se = he.ref;
    return {
      $$typeof: r,
      type: T,
      key: I,
      ref: Se !== void 0 ? Se : null,
      props: he
    };
  }
  function le(T, I) {
    return ne(T.type, I, T.props);
  }
  function ie(T) {
    return typeof T == "object" && T !== null && T.$$typeof === r;
  }
  function re(T) {
    var I = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + T.replace(/[=:]/g, function(he) {
      return I[he];
    });
  }
  var se = /\/+/g;
  function Y(T, I) {
    return typeof T == "object" && T !== null && T.key != null ? re("" + T.key) : I.toString(36);
  }
  function me(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(ve, ve) : (T.status = "pending", T.then(function(I) {
          T.status === "pending" && (T.status = "fulfilled", T.value = I);
        }, function(I) {
          T.status === "pending" && (T.status = "rejected", T.reason = I);
        })), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function de(T, I, he, Se, Ue) {
    var De = typeof T;
    (De === "undefined" || De === "boolean") && (T = null);
    var Le = !1;
    if (T === null) Le = !0;
    else switch (De) {
      case "bigint":
      case "string":
      case "number":
        Le = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case r:
          case u:
            Le = !0;
            break;
          case S:
            return Le = T._init, de(Le(T._payload), I, he, Se, Ue);
        }
    }
    if (Le) return Ue = Ue(T), Le = Se === "" ? "." + Y(T, 0) : Se, be(Ue) ? (he = "", Le != null && (he = Le.replace(se, "$&/") + "/"), de(Ue, I, he, "", function(jn) {
      return jn;
    })) : Ue != null && (ie(Ue) && (Ue = le(Ue, he + (Ue.key == null || T && T.key === Ue.key ? "" : ("" + Ue.key).replace(se, "$&/") + "/") + Le)), I.push(Ue)), 1;
    Le = 0;
    var ue = Se === "" ? "." : Se + ":";
    if (be(T)) for (var Ee = 0; Ee < T.length; Ee++) Se = T[Ee], De = ue + Y(Se, Ee), Le += de(Se, I, he, De, Ue);
    else if (Ee = B(T), typeof Ee == "function") for (T = Ee.call(T), Ee = 0; !(Se = T.next()).done; ) Se = Se.value, De = ue + Y(Se, Ee++), Le += de(Se, I, he, De, Ue);
    else if (De === "object") {
      if (typeof T.then == "function") return de(me(T), I, he, Se, Ue);
      throw I = String(T), Error("Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead.");
    }
    return Le;
  }
  function Re(T, I, he) {
    if (T == null) return T;
    var Se = [], Ue = 0;
    return de(T, Se, "", "", function(De) {
      return I.call(he, De, Ue++);
    }), Se;
  }
  function ke(T) {
    if (T._status === -1) {
      var I = (0, T._result)();
      I.then(function(he) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = he, I.status === void 0 && (I.status = "fulfilled", I.value = he));
      }, function(he) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = he, I.status === void 0 && (I.status = "rejected", I.reason = he));
      }), T._status === -1 && (T._status = 0, T._result = I);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var vt = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var I = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(I)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function Lt(T) {
    var I = ge.T, he = {};
    he.types = I !== null ? I.types : null, ge.T = he;
    try {
      var Se = T(), Ue = ge.S;
      Ue !== null && Ue(he, Se), typeof Se == "object" && Se !== null && typeof Se.then == "function" && Se.then(ve, vt);
    } catch (De) {
      vt(De);
    } finally {
      I !== null && he.types !== null && (I.types = he.types), ge.T = I;
    }
  }
  function qn(T) {
    var I = ge.T;
    if (I !== null) {
      var he = I.types;
      he === null ? I.types = [T] : he.indexOf(T) === -1 && he.push(T);
    } else Lt(qn.bind(null, T));
  }
  var Kt = {
    map: Re,
    forEach: function(T, I, he) {
      Re(T, function() {
        I.apply(this, arguments);
      }, he);
    },
    count: function(T) {
      var I = 0;
      return Re(T, function() {
        I++;
      }), I;
    },
    toArray: function(T) {
      return Re(T, function(I) {
        return I;
      }) || [];
    },
    only: function(T) {
      if (!ie(T)) throw Error("React.Children.only expected to receive a single React element child.");
      return T;
    }
  };
  n.Activity = _, n.Children = Kt, n.Component = L, n.Fragment = o, n.Profiler = f, n.PureComponent = te, n.StrictMode = s, n.Suspense = p, n.ViewTransition = N, n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ge, n.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return ge.H.useMemoCache(T);
    }
  }, n.addTransitionType = qn, n.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, n.cacheSignal = function() {
    return null;
  }, n.cloneElement = function(T, I, he) {
    if (T == null) throw Error("The argument must be a React element, but you passed " + T + ".");
    var Se = J({}, T.props), Ue = T.key;
    if (I != null) for (De in I.key !== void 0 && (Ue = "" + I.key), I) !we.call(I, De) || De === "key" || De === "__self" || De === "__source" || De === "ref" && I.ref === void 0 || (Se[De] = I[De]);
    var De = arguments.length - 2;
    if (De === 1) Se.children = he;
    else if (1 < De) {
      for (var Le = Array(De), ue = 0; ue < De; ue++) Le[ue] = arguments[ue + 2];
      Se.children = Le;
    }
    return ne(T.type, Ue, Se);
  }, n.createContext = function(T) {
    return T = {
      $$typeof: m,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: d,
      _context: T
    }, T;
  }, n.createElement = function(T, I, he) {
    var Se, Ue = {}, De = null;
    if (I != null) for (Se in I.key !== void 0 && (De = "" + I.key), I) we.call(I, Se) && Se !== "key" && Se !== "__self" && Se !== "__source" && (Ue[Se] = I[Se]);
    var Le = arguments.length - 2;
    if (Le === 1) Ue.children = he;
    else if (1 < Le) {
      for (var ue = Array(Le), Ee = 0; Ee < Le; Ee++) ue[Ee] = arguments[Ee + 2];
      Ue.children = ue;
    }
    if (T && T.defaultProps) for (Se in Le = T.defaultProps, Le) Ue[Se] === void 0 && (Ue[Se] = Le[Se]);
    return ne(T, De, Ue);
  }, n.createRef = function() {
    return { current: null };
  }, n.forwardRef = function(T) {
    return {
      $$typeof: h,
      render: T
    };
  }, n.isValidElement = ie, n.lazy = function(T) {
    return {
      $$typeof: S,
      _payload: {
        _status: -1,
        _result: T
      },
      _init: ke
    };
  }, n.memo = function(T, I) {
    return {
      $$typeof: b,
      type: T,
      compare: I === void 0 ? null : I
    };
  }, n.startTransition = Lt, n.unstable_useCacheRefresh = function() {
    return ge.H.useCacheRefresh();
  }, n.use = function(T) {
    return ge.H.use(T);
  }, n.useActionState = function(T, I, he) {
    return ge.H.useActionState(T, I, he);
  }, n.useCallback = function(T, I) {
    return ge.H.useCallback(T, I);
  }, n.useContext = function(T) {
    return ge.H.useContext(T);
  }, n.useDebugValue = function() {
  }, n.useDeferredValue = function(T, I) {
    return ge.H.useDeferredValue(T, I);
  }, n.useEffect = function(T, I) {
    return ge.H.useEffect(T, I);
  }, n.useEffectEvent = function(T) {
    return ge.H.useEffectEvent(T);
  }, n.useId = function() {
    return ge.H.useId();
  }, n.useImperativeHandle = function(T, I, he) {
    return ge.H.useImperativeHandle(T, I, he);
  }, n.useInsertionEffect = function(T, I) {
    return ge.H.useInsertionEffect(T, I);
  }, n.useLayoutEffect = function(T, I) {
    return ge.H.useLayoutEffect(T, I);
  }, n.useMemo = function(T, I) {
    return ge.H.useMemo(T, I);
  }, n.useOptimistic = function(T, I) {
    return ge.H.useOptimistic(T, I);
  }, n.useReducer = function(T, I, he) {
    return ge.H.useReducer(T, I, he);
  }, n.useRef = function(T) {
    return ge.H.useRef(T);
  }, n.useState = function(T) {
    return ge.H.useState(T);
  }, n.useSyncExternalStore = function(T, I, he) {
    return ge.H.useSyncExternalStore(T, I, he);
  }, n.useTransition = function() {
    return ge.H.useTransition();
  }, n.version = "19.3.1";
})), yc = /* @__PURE__ */ Ln(((n, r) => {
  r.exports = XS();
}));
function Py(n, r) {
  var u = Object.keys(n);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(n);
    r && (o = o.filter((function(s) {
      return Object.getOwnPropertyDescriptor(n, s).enumerable;
    }))), u.push.apply(u, o);
  }
  return u;
}
function rc(n) {
  for (var r = 1; r < arguments.length; r++) {
    var u = arguments[r] != null ? arguments[r] : {};
    r % 2 ? Py(Object(u), !0).forEach((function(o) {
      QS(n, o, u[o]);
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(u)) : Py(Object(u)).forEach((function(o) {
      Object.defineProperty(n, o, Object.getOwnPropertyDescriptor(u, o));
    }));
  }
  return n;
}
function ig(n) {
  return (ig = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  })(n);
}
function QS(n, r, u) {
  return r in n ? Object.defineProperty(n, r, {
    value: u,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : n[r] = u, n;
}
function Od(n) {
  return (Od = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  })(n);
}
function og(n, r) {
  var u;
  if (typeof (u = r.domElement ? function() {
    return r.domElement;
  } : r.domElementGetter ? r.domElementGetter : n.domElementGetter ? n.domElementGetter : (function(o) {
    var s = o.appName || o.name;
    if (!s) throw Error("single-spa's dom-element-getter-helpers was not given an application name as a prop, so it can't make a unique dom element container for the react application");
    var f = "single-spa-application:".concat(s);
    return function() {
      var d = document.getElementById(f);
      return d || ((d = document.createElement("div")).id = f, document.body.appendChild(d)), d;
    };
  })(r)) != "function") throw Error("single-spa's dom-element-getter-helpers was given an invalid domElementGetter for application or parcel '".concat(r.name, "'. Expected a function, received ").concat(Od(u)));
  return function() {
    var o = u(r);
    if (!(o instanceof HTMLElement)) throw Error("single-spa's dom-element-getter-helpers: domElementGetter returned an invalid dom element for application or parcel '".concat(r.name, "'. Expected HTMLElement, received ").concat(Od(o)));
    return o;
  };
}
var ci = null;
try {
  ci = yc().createContext();
} catch {
}
var FS = {
  React: null,
  ReactDOM: null,
  ReactDOMClient: null,
  rootComponent: null,
  loadRootComponent: null,
  errorBoundary: null,
  errorBoundaryClass: null,
  domElementGetter: null,
  parcelCanUpdate: !0,
  suppressComponentDidCatchWarning: !1,
  domElements: {},
  renderResults: {},
  updateResolves: {},
  unmountResolves: {}
};
function KS(n) {
  if (ig(n) !== "object") throw new Error("single-spa-react requires a configuration object");
  var r, u = rc(rc({}, FS), n);
  if (!u.React) throw new Error("single-spa-react must be passed opts.React");
  if (!u.ReactDOM && !u.ReactDOMClient) throw new Error("single-spa-react must be passed opts.ReactDOM or opts.ReactDOMClient");
  if (u.renderType || ((r = u.ReactDOMClient) !== null && r !== void 0 && r.createRoot ? u.renderType = "createRoot" : u.renderType = "render"), !u.rootComponent && !u.loadRootComponent) throw new Error("single-spa-react must be passed opts.rootComponent or opts.loadRootComponent");
  if (u.errorBoundary && typeof u.errorBoundary != "function") throw Error("The errorBoundary opt for single-spa-react must either be omitted or be a function that returns React elements");
  !ci && u.React.createContext && (ci = u.React.createContext()), u.SingleSpaRoot = (function(s) {
    function f(d) {
      f.displayName = "SingleSpaRoot(".concat(d.name, ")");
    }
    return f.prototype = Object.create(s.React.Component.prototype), f.prototype.componentDidMount = function() {
      setTimeout(this.props.mountFinished);
    }, f.prototype.componentWillUnmount = function() {
      setTimeout(this.props.unmountFinished);
    }, f.prototype.render = function() {
      return setTimeout(this.props.updateFinished), this.props.children;
    }, f;
  })(u);
  var o = {
    bootstrap: JS.bind(null, u),
    mount: IS.bind(null, u),
    unmount: PS.bind(null, u)
  };
  return u.parcelCanUpdate && (o.update = WS.bind(null, u)), o;
}
function JS(n, r) {
  return n.rootComponent ? Promise.resolve() : n.loadRootComponent(r).then((function(u) {
    n.rootComponent = u;
  }));
}
function IS(n, r) {
  return new Promise((function(u, o) {
    n.suppressComponentDidCatchWarning || !(function(m) {
      if (!(m && typeof m.version == "string" && m.version.indexOf(".") >= 0)) return !1;
      var h = m.version.slice(0, m.version.indexOf("."));
      try {
        return Number(h) >= 16;
      } catch {
        return !1;
      }
    })(n.React) || n.errorBoundary || n.errorBoundaryClass || (n.rootComponent.prototype ? n.rootComponent.prototype.componentDidCatch || console.warn("single-spa-react: ".concat(r.name || r.appName || r.childAppName, "'s rootComponent should implement componentDidCatch to avoid accidentally unmounting the entire single-spa application.")) : console.warn("single-spa-react: ".concat(r.name || r.appName || r.childAppName, "'s rootComponent does not implement an error boundary.  If using a functional component, consider providing an opts.errorBoundary to singleSpaReact(opts).")));
    var s = cg(n, r, (function() {
      u(this);
    })), f = og(n, r)(), d = (function(m) {
      var h = m.reactDom, p = m.renderType, b = m.elementToRender, S = m.domElement, _ = h[p];
      if (typeof _ != "function") throw new Error('renderType "'.concat(p, '" did not return a function.'));
      switch (p) {
        case "createRoot":
        case "unstable_createRoot":
        case "createBlockingRoot":
        case "unstable_createBlockingRoot":
          var N = _(S);
          return N.render(b), N;
        case "hydrateRoot":
          return _(S, b);
        default:
          return _(b, S), null;
      }
    })({
      elementToRender: s,
      domElement: f,
      reactDom: Fd(n),
      renderType: eE(n)
    });
    n.domElements[r.name] = f, n.renderResults[r.name] = d;
  }));
}
function PS(n, r) {
  return new Promise((function(u) {
    n.unmountResolves[r.name] = u;
    var o = n.renderResults[r.name];
    o && o.unmount ? o.unmount() : Fd(n).unmountComponentAtNode(n.domElements[r.name]), delete n.domElements[r.name], delete n.renderResults[r.name];
  }));
}
function WS(n, r) {
  return new Promise((function(u) {
    n.updateResolves[r.name] || (n.updateResolves[r.name] = []), n.updateResolves[r.name].push(u);
    var o = cg(n, r, null), s = n.renderResults[r.name];
    if (s && s.render) s.render(o);
    else {
      var f = og(n, r)();
      Fd(n).render(o, f);
    }
  }));
}
function Fd(n) {
  return n.ReactDOMClient || n.ReactDOM;
}
function eE(n) {
  return typeof n.renderType == "function" ? n.renderType() : n.renderType;
}
function cg(n, r, u) {
  var o = n.React.createElement(n.rootComponent, r), s = ci ? n.React.createElement(ci.Provider, { value: r }, o) : o;
  return (n.errorBoundary || r.errorBoundary || n.errorBoundaryClass || r.errorBoundaryClass) && (n.errorBoundaryClass = n.errorBoundaryClass || r.errorBoundaryClass || (function(f, d) {
    function m(h) {
      f.React.Component.apply(this, arguments), this.state = {
        caughtError: null,
        caughtErrorInfo: null
      }, m.displayName = "SingleSpaReactErrorBoundary(".concat(h.name, ")");
    }
    return m.prototype = Object.create(f.React.Component.prototype), m.prototype.render = function() {
      return this.state.caughtError ? (f.errorBoundary || d.errorBoundary)(this.state.caughtError, this.state.caughtErrorInfo, this.props) : this.props.children;
    }, m.prototype.componentDidCatch = function(h, p) {
      this.setState({
        caughtError: h,
        caughtErrorInfo: p
      });
    }, m;
  })(n, r), s = n.React.createElement(n.errorBoundaryClass, r, s)), s = n.React.createElement(n.SingleSpaRoot, rc(rc({}, r), {}, {
    mountFinished: u,
    updateFinished: function() {
      n.updateResolves[r.name] && (n.updateResolves[r.name].forEach((function(f) {
        return f();
      })), delete n.updateResolves[r.name]);
    },
    unmountFinished: function() {
      n.unmountResolves[r.name] && (n.unmountResolves[r.name](), delete n.unmountResolves[r.name]);
    }
  }), s);
}
var tE = /* @__PURE__ */ Ln(((n) => {
  function r(Y, me) {
    var de = Y.length;
    Y.push(me);
    e: for (; 0 < de; ) {
      var Re = de - 1 >>> 1, ke = Y[Re];
      if (0 < s(ke, me)) Y[Re] = me, Y[de] = ke, de = Re;
      else break e;
    }
  }
  function u(Y) {
    return Y.length === 0 ? null : Y[0];
  }
  function o(Y) {
    if (Y.length === 0) return null;
    var me = Y[0], de = Y.pop();
    if (de !== me) {
      Y[0] = de;
      e: for (var Re = 0, ke = Y.length, vt = ke >>> 1; Re < vt; ) {
        var Lt = 2 * (Re + 1) - 1, qn = Y[Lt], Kt = Lt + 1, T = Y[Kt];
        if (0 > s(qn, de)) Kt < ke && 0 > s(T, qn) ? (Y[Re] = T, Y[Kt] = de, Re = Kt) : (Y[Re] = qn, Y[Lt] = de, Re = Lt);
        else if (Kt < ke && 0 > s(T, de)) Y[Re] = T, Y[Kt] = de, Re = Kt;
        else break e;
      }
    }
    return me;
  }
  function s(Y, me) {
    var de = Y.sortIndex - me.sortIndex;
    return de !== 0 ? de : Y.id - me.id;
  }
  if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
    var f = performance;
    n.unstable_now = function() {
      return f.now();
    };
  } else {
    var d = Date, m = d.now();
    n.unstable_now = function() {
      return d.now() - m;
    };
  }
  var h = [], p = [], b = 1, S = null, _ = 3, N = !1, j = !1, B = !1, P = !1, J = typeof setTimeout == "function" ? setTimeout : null, ee = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
  function pe(Y) {
    for (var me = u(p); me !== null; ) {
      if (me.callback === null) o(p);
      else if (me.startTime <= Y) o(p), me.sortIndex = me.expirationTime, r(h, me);
      else break;
      me = u(p);
    }
  }
  function te(Y) {
    if (B = !1, pe(Y), !j) if (u(h) !== null) j = !0, K || (K = !0, le());
    else {
      var me = u(p);
      me !== null && se(te, me.startTime - Y);
    }
  }
  var K = !1, be = -1, ve = 5, ge = -1;
  function we() {
    return P ? !0 : !(n.unstable_now() - ge < ve);
  }
  function ne() {
    if (P = !1, K) {
      var Y = n.unstable_now();
      ge = Y;
      var me = !0;
      try {
        e: {
          j = !1, B && (B = !1, ee(be), be = -1), N = !0;
          var de = _;
          try {
            t: {
              for (pe(Y), S = u(h); S !== null && !(S.expirationTime > Y && we()); ) {
                var Re = S.callback;
                if (typeof Re == "function") {
                  S.callback = null, _ = S.priorityLevel;
                  var ke = Re(S.expirationTime <= Y);
                  if (Y = n.unstable_now(), typeof ke == "function") {
                    S.callback = ke, pe(Y), me = !0;
                    break t;
                  }
                  S === u(h) && o(h), pe(Y);
                } else o(h);
                S = u(h);
              }
              if (S !== null) me = !0;
              else {
                var vt = u(p);
                vt !== null && se(te, vt.startTime - Y), me = !1;
              }
            }
            break e;
          } finally {
            S = null, _ = de, N = !1;
          }
          me = void 0;
        }
      } finally {
        me ? le() : K = !1;
      }
    }
  }
  var le;
  if (typeof L == "function") le = function() {
    L(ne);
  };
  else if (typeof MessageChannel < "u") {
    var ie = new MessageChannel(), re = ie.port2;
    ie.port1.onmessage = ne, le = function() {
      re.postMessage(null);
    };
  } else le = function() {
    J(ne, 0);
  };
  function se(Y, me) {
    be = J(function() {
      Y(n.unstable_now());
    }, me);
  }
  n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(Y) {
    Y.callback = null;
  }, n.unstable_forceFrameRate = function(Y) {
    0 > Y || 125 < Y ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ve = 0 < Y ? Math.floor(1e3 / Y) : 5;
  }, n.unstable_getCurrentPriorityLevel = function() {
    return _;
  }, n.unstable_next = function(Y) {
    switch (_) {
      case 1:
      case 2:
      case 3:
        var me = 3;
        break;
      default:
        me = _;
    }
    var de = _;
    _ = me;
    try {
      return Y();
    } finally {
      _ = de;
    }
  }, n.unstable_requestPaint = function() {
    P = !0;
  }, n.unstable_runWithPriority = function(Y, me) {
    switch (Y) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        Y = 3;
    }
    var de = _;
    _ = Y;
    try {
      return me();
    } finally {
      _ = de;
    }
  }, n.unstable_scheduleCallback = function(Y, me, de) {
    var Re = n.unstable_now();
    switch (typeof de == "object" && de !== null ? (de = de.delay, de = typeof de == "number" && 0 < de ? Re + de : Re) : de = Re, Y) {
      case 1:
        var ke = -1;
        break;
      case 2:
        ke = 250;
        break;
      case 5:
        ke = 1073741823;
        break;
      case 4:
        ke = 1e4;
        break;
      default:
        ke = 5e3;
    }
    return ke = de + ke, Y = {
      id: b++,
      callback: me,
      priorityLevel: Y,
      startTime: de,
      expirationTime: ke,
      sortIndex: -1
    }, de > Re ? (Y.sortIndex = de, r(p, Y), u(h) === null && Y === u(p) && (B ? (ee(be), be = -1) : B = !0, se(te, de - Re))) : (Y.sortIndex = ke, r(h, Y), j || N || (j = !0, K || (K = !0, le()))), Y;
  }, n.unstable_shouldYield = we, n.unstable_wrapCallback = function(Y) {
    var me = _;
    return function() {
      var de = _;
      _ = me;
      try {
        return Y.apply(this, arguments);
      } finally {
        _ = de;
      }
    };
  };
})), nE = /* @__PURE__ */ Ln(((n, r) => {
  r.exports = tE();
})), aE = /* @__PURE__ */ Ln(((n) => {
  var r = yc();
  function u(S) {
    var _ = "https://react.dev/errors/" + S;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var N = 2; N < arguments.length; N++) _ += "&args[]=" + encodeURIComponent(arguments[N]);
    }
    return "Minified React error #" + S + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var s = {
    d: {
      f: o,
      r: function() {
        throw Error(u(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, f = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), m = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function h(S, _, N) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: j == null ? null : j === m ? m : "" + j,
      children: S,
      containerInfo: _,
      implementation: N
    };
  }
  var p = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(S, _) {
    if (S === "font") return "";
    if (typeof _ == "string") return _ === "use-credentials" ? _ : "";
  }
  n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, n.browser = function(S) {
    return {
      $$typeof: d,
      _reason: S
    };
  }, n.createPortal = function(S, _) {
    var N = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11) throw Error(u(299));
    return h(S, _, null, N);
  }, n.flushSync = function(S) {
    var _ = p.T, N = s.p;
    try {
      if (p.T = null, s.p = 2, S) return S();
    } finally {
      p.T = _, s.p = N, s.d.f();
    }
  }, n.preconnect = function(S, _) {
    typeof S == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, s.d.C(S, _));
  }, n.prefetchDNS = function(S) {
    typeof S == "string" && s.d.D(S);
  }, n.preinit = function(S, _) {
    if (typeof S == "string" && _ && typeof _.as == "string") {
      var N = _.as, j = b(N, _.crossOrigin), B = typeof _.integrity == "string" ? _.integrity : void 0, P = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      N === "style" ? s.d.S(S, typeof _.precedence == "string" ? _.precedence : void 0, {
        crossOrigin: j,
        integrity: B,
        fetchPriority: P
      }) : N === "script" && s.d.X(S, {
        crossOrigin: j,
        integrity: B,
        fetchPriority: P,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, n.preinitModule = function(S, _) {
    if (typeof S == "string") if (typeof _ == "object" && _ !== null) {
      if (_.as == null || _.as === "script") {
        var N = b(_.as, _.crossOrigin);
        s.d.M(S, {
          crossOrigin: N,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      }
    } else _ ?? s.d.M(S);
  }, n.preload = function(S, _) {
    if (typeof S == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var N = _.as, j = b(N, _.crossOrigin);
      s.d.L(S, N, {
        crossOrigin: j,
        integrity: typeof _.integrity == "string" ? _.integrity : void 0,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0,
        type: typeof _.type == "string" ? _.type : void 0,
        fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0,
        referrerPolicy: typeof _.referrerPolicy == "string" ? _.referrerPolicy : void 0,
        imageSrcSet: typeof _.imageSrcSet == "string" ? _.imageSrcSet : void 0,
        imageSizes: typeof _.imageSizes == "string" ? _.imageSizes : void 0,
        media: typeof _.media == "string" ? _.media : void 0
      });
    }
  }, n.preloadModule = function(S, _) {
    if (typeof S == "string") if (_) {
      var N = b(_.as, _.crossOrigin);
      s.d.m(S, {
        as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
        crossOrigin: N,
        integrity: typeof _.integrity == "string" ? _.integrity : void 0,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0,
        fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
      });
    } else s.d.m(S);
  }, n.requestFormReset = function(S) {
    s.d.r(S);
  }, n.unstable_batchedUpdates = function(S, _) {
    return S(_);
  }, n.useFormState = function(S, _, N) {
    return p.H.useFormState(S, _, N);
  }, n.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, n.version = "19.3.1";
})), sg = /* @__PURE__ */ Ln(((n, r) => {
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (o) {
        console.error(o);
      }
  }
  u(), r.exports = aE();
})), rE = /* @__PURE__ */ Ln(((n) => {
  var r = nE(), u = yc(), o = sg();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++) t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function d(e) {
    for (var t = e, a = t; a && !a.alternate; ) t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (d(e) !== e) throw Error(s(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var i = a.return;
      if (i === null) break;
      var c = i.alternate;
      if (c === null) {
        if (l = i.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (i.child === c.child) {
        for (c = i.child; c; ) {
          if (c === a) return p(i), e;
          if (c === l) return p(i), t;
          c = c.sibling;
        }
        throw Error(s(188));
      }
      if (a.return !== l.return) a = i, l = c;
      else {
        for (var v = !1, y = i.child; y; ) {
          if (y === a) {
            v = !0, a = i, l = c;
            break;
          }
          if (y === l) {
            v = !0, l = i, a = c;
            break;
          }
          y = y.sibling;
        }
        if (!v) {
          for (y = c.child; y; ) {
            if (y === a) {
              v = !0, a = c, l = i;
              break;
            }
            if (y === l) {
              v = !0, l = c, a = i;
              break;
            }
            y = y.sibling;
          }
          if (!v) throw Error(s(189));
        }
      }
      if (a.alternate !== l) throw Error(s(190));
    }
    if (a.tag !== 3) throw Error(s(188));
    return a.stateNode.current === a ? e : t;
  }
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = S(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function _(e, t, a, l, i, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, l, i, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && _(e.child, t, a, l, i, c)) return !0;
      e = e.sibling;
    }
    return !1;
  }
  function N(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function j(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function B(e) {
    var t = [null, null], a = N(e);
    return a === null || P(t, e, a.child, { foundSelf: !1 }), t;
  }
  function P(e, t, a, l) {
    for (; a !== null; ) {
      if (a === t) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && P(e, t, a.child, l)) return !0;
      a = a.sibling;
    }
    return !1;
  }
  function J(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var ee = null, L = null;
  function pe(e, t, a) {
    return e === a ? !0 : e === t ? (ee = e, !0) : !1;
  }
  function te(e, t, a) {
    return e === a ? (L = e, !1) : e === t ? (L !== null && (ee = e), !0) : !1;
  }
  function K(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function be(e, t, a) {
    for (var l = 0, i = e; i; i = a(i)) l++;
    i = 0;
    for (var c = t; c; c = a(c)) i++;
    for (; 0 < l - i; ) e = a(e), l--;
    for (; 0 < i - l; ) t = a(t), i--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate) return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var ve = Object.assign, ge = /* @__PURE__ */ Symbol.for("react.element"), we = /* @__PURE__ */ Symbol.for("react.transitional.element"), ne = /* @__PURE__ */ Symbol.for("react.portal"), le = /* @__PURE__ */ Symbol.for("react.fragment"), ie = /* @__PURE__ */ Symbol.for("react.strict_mode"), re = /* @__PURE__ */ Symbol.for("react.profiler"), se = /* @__PURE__ */ Symbol.for("react.consumer"), Y = /* @__PURE__ */ Symbol.for("react.context"), me = /* @__PURE__ */ Symbol.for("react.forward_ref"), de = /* @__PURE__ */ Symbol.for("react.suspense"), Re = /* @__PURE__ */ Symbol.for("react.suspense_list"), ke = /* @__PURE__ */ Symbol.for("react.memo"), vt = /* @__PURE__ */ Symbol.for("react.lazy"), Lt = /* @__PURE__ */ Symbol.for("react.activity"), qn = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Kt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), I = /* @__PURE__ */ Symbol.for("react.recoverable"), he = Symbol.iterator;
  function Se(e) {
    return e === null || typeof e != "object" ? null : (e = he && e[he] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ue = /* @__PURE__ */ Symbol.for("react.client.reference");
  function De(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.$$typeof === Ue ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case re:
        return "Profiler";
      case ie:
        return "StrictMode";
      case de:
        return "Suspense";
      case Re:
        return "SuspenseList";
      case Lt:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ne:
        return "Portal";
      case Y:
        return e.displayName || "Context";
      case se:
        return (e._context.displayName || "Context") + ".Consumer";
      case me:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ke:
        return t = e.displayName || null, t !== null ? t : De(e.type) || "Memo";
      case vt:
        t = e._payload, e = e._init;
        try {
          return De(e(t));
        } catch {
        }
    }
    return null;
  }
  var Le = Array.isArray, ue = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ee = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, jn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, fr = [], la = -1;
  function rn(e) {
    return { current: e };
  }
  function rt(e) {
    0 > la || (e.current = fr[la], fr[la] = null, la--);
  }
  function Ie(e, t) {
    la++, fr[la] = e.current, e.current = t;
  }
  var ln = rn(null), wa = rn(null), Jt = rn(null), Qr = rn(null);
  function Fr(e, t) {
    switch (Ie(Jt, t), Ie(wa, e), Ie(ln, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? uy(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI) t = uy(t), e = iy(t, e);
        else switch (e) {
          case "svg":
            e = 1;
            break;
          case "math":
            e = 2;
            break;
          default:
            e = 0;
        }
    }
    rt(ln), Ie(ln, e);
  }
  function ua() {
    rt(ln), rt(wa), rt(Jt);
  }
  function Da(e) {
    var t = e.memoizedState;
    t !== null && ($l._currentValue = t.memoizedState, Ie(Qr, e)), t = ln.current;
    var a = iy(t, e.type);
    t !== a && (Ie(wa, e), Ie(ln, a));
  }
  function ia(e) {
    wa.current === e && (rt(ln), rt(wa)), Qr.current === e && (rt(Qr), $l._currentValue = jn);
  }
  var lu, uu;
  function kn(e) {
    if (lu === void 0) try {
      throw Error();
    } catch (a) {
      var t = a.stack.trim().match(/\n( *(at )?)/);
      lu = t && t[1] || "", uu = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
    }
    return `
` + lu + e + uu;
  }
  var dr = !1;
  function Kr(e, t) {
    if (!e || dr) return "";
    dr = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = { DetermineComponentFrameRoot: function() {
        try {
          if (t) {
            var $ = function() {
              throw Error();
            };
            if (Object.defineProperty($.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct($, []);
              } catch (ae) {
                var R = ae;
              }
              Reflect.construct(e, [], $);
            } else {
              try {
                $.call();
              } catch (ae) {
                R = ae;
              }
              $ = !1;
              try {
                var M = Object.getOwnPropertyDescriptor(e.prototype, "props");
                Object.defineProperty(e.prototype, "props", {
                  configurable: !0,
                  set: function() {
                    throw Error();
                  }
                }), $ = !0, new e();
              } finally {
                $ && (M !== void 0 ? Object.defineProperty(e.prototype, "props", M) : delete e.prototype.props);
              }
            }
          } else {
            try {
              throw Error();
            } catch (ae) {
              R = ae;
            }
            ($ = e()) && typeof $.catch == "function" && $.catch(function() {
            });
          }
        } catch (ae) {
          if (ae && R && typeof ae.stack == "string") return [ae.stack, R.stack];
        }
        return [null, null];
      } };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
      i && i.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var c = l.DetermineComponentFrameRoot(), v = c[0], y = c[1];
      if (v && y) {
        var O = v.split(`
`), D = y.split(`
`);
        for (i = l = 0; l < O.length && !O[l].includes("DetermineComponentFrameRoot"); ) l++;
        for (; i < D.length && !D[i].includes("DetermineComponentFrameRoot"); ) i++;
        if (l === O.length || i === D.length) for (l = O.length - 1, i = D.length - 1; 1 <= l && 0 <= i && O[l] !== D[i]; ) i--;
        for (; 1 <= l && 0 <= i; l--, i--) if (O[l] !== D[i]) {
          if (l !== 1 || i !== 1) do
            if (l--, i--, 0 > i || O[l] !== D[i]) {
              var U = `
` + O[l].replace(" at new ", " at ");
              return e.displayName && U.includes("<anonymous>") && (U = U.replace("<anonymous>", e.displayName)), U;
            }
          while (1 <= l && 0 <= i);
          break;
        }
      }
    } finally {
      dr = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? kn(a) : "";
  }
  function iu(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return kn(e.type);
      case 16:
        return kn("Lazy");
      case 13:
        return e.child !== t && t !== null ? kn("Suspense Fallback") : kn("Suspense");
      case 19:
        return kn("SuspenseList");
      case 0:
      case 15:
        return Kr(e.type, !1);
      case 11:
        return Kr(e.type.render, !1);
      case 1:
        return Kr(e.type, !0);
      case 31:
        return kn("Activity");
      case 30:
        return kn("ViewTransition");
      default:
        return "";
    }
  }
  function Jr(e) {
    try {
      var t = "", a = null;
      do
        t += iu(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var ou = Object.prototype.hasOwnProperty, Ir = r.unstable_scheduleCallback, cu = r.unstable_cancelCallback, Si = r.unstable_shouldYield, Ei = r.unstable_requestPaint, qt = r.unstable_now, wc = r.unstable_getCurrentPriorityLevel, Dc = r.unstable_ImmediatePriority, xc = r.unstable_UserBlockingPriority, vr = r.unstable_NormalPriority, g = r.unstable_LowPriority, z = r.unstable_IdlePriority, C = r.log, V = r.unstable_setDisableYieldValue, Z = null, Q = null;
  function F(e) {
    if (typeof C == "function" && V(e), Q && typeof Q.setStrictMode == "function") try {
      Q.setStrictMode(Z, e);
    } catch {
    }
  }
  var G = Math.clz32 ? Math.clz32 : Ae, W = Math.log, ce = Math.LN2;
  function Ae(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (W(e) / ce | 0) | 0;
  }
  var He = 256, lt = 262144, pt = 4194304;
  function gt(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Yn(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var i = 0, c = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var y = l & 134217727;
    return y !== 0 ? (l = y & ~c, l !== 0 ? i = gt(l) : (v &= y, v !== 0 ? i = gt(v) : a || (a = y & ~e, a !== 0 && (i = gt(a))))) : (y = l & ~c, y !== 0 ? i = gt(y) : v !== 0 ? i = gt(v) : a || (a = l & ~e, a !== 0 && (i = gt(a)))), i === 0 ? 0 : t !== 0 && t !== i && (t & c) === 0 && (c = i & -i, a = t & -t, c >= a || c === 32 && (a & 4194048) !== 0) ? t : i;
  }
  function mr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function hr(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0) for (e = e.entanglements, a &= t; 0 < a; ) {
      var l = 31 - G(a), i = 1 << l;
      t |= e[l], a &= ~i;
    }
    return t;
  }
  function Pr(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Oi() {
    var e = pt;
    return pt <<= 1, (pt & 62914560) === 0 && (pt = 4194304), e;
  }
  function Wr(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function su(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function yb(e, t, a, l, i, c) {
    var v = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var y = e.entanglements, O = e.expirationTimes, D = e.hiddenUpdates;
    for (a = v & ~a; 0 < a; ) {
      var U = 31 - G(a), $ = 1 << U;
      y[U] = 0, O[U] = -1;
      var R = D[U];
      if (R !== null) for (D[U] = null, U = 0; U < R.length; U++) {
        var M = R[U];
        M !== null && (M.lane &= -536870913);
      }
      a &= ~$;
    }
    l !== 0 && jv(e, l, 0), c !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(v & ~t));
  }
  function jv(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - G(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Uv(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - G(a), i = 1 << l;
      i & t | e[l] & t && (e[l] |= t), a &= ~i;
    }
  }
  function Vv(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Mc(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Mc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function jc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Zv() {
    var e = Ee.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Gy(e.type));
  }
  function Bv(e, t) {
    var a = Ee.p;
    try {
      return Ee.p = e, t();
    } finally {
      Ee.p = a;
    }
  }
  var oa = Math.random().toString(36).slice(2), xt = "__reactFiber$" + oa, It = "__reactProps$" + oa, el = "__reactContainer$" + oa, Hv = "__reactEvents$" + oa, pb = "__reactListeners$" + oa, gb = "__reactHandles$" + oa, $v = "__reactResources$" + oa, fu = "__reactMarker$" + oa, zi = "__reactLoad$" + oa;
  function Ai(e) {
    delete e[xt], delete e[It], delete e[pb], delete e[gb];
  }
  function yr(e) {
    var t;
    if (t = e[xt]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[el] || a[xt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null) for (e = Ay(e); e !== null; ) {
          if (a = e[xt]) return a;
          e = Ay(e);
        }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function tl(e) {
    if (e = e[xt] || e[el]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
    }
    return null;
  }
  function du(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function nl(e) {
    var t = e[$v];
    return t || (t = e[$v] = {
      hoistableStyles: /* @__PURE__ */ new Map(),
      hoistableScripts: /* @__PURE__ */ new Map()
    }), t;
  }
  function At(e) {
    e[fu] = !0;
  }
  function Lv(e) {
    e[zi] = void 0;
  }
  var qv = /* @__PURE__ */ new Set(), kv = {};
  function pr(e, t) {
    al(e, t), al(e + "Capture", t);
  }
  function al(e, t) {
    for (kv[e] = t, e = 0; e < t.length; e++) qv.add(t[e]);
  }
  var _b = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Yv = {}, Gv = {};
  function bb(e) {
    return ou.call(Gv, e) ? !0 : ou.call(Yv, e) ? !1 : _b.test(e) ? Gv[e] = !0 : (Yv[e] = !0, !1);
  }
  var qe = !1;
  function Xv() {
    var e = qe;
    return qe = !1, e;
  }
  function Ti(e, t, a) {
    if (bb(t)) if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
          e.removeAttribute(t);
          return;
        case "boolean":
          var l = t.toLowerCase().slice(0, 5);
          if (l !== "data-" && l !== "aria-") {
            e.removeAttribute(t);
            return;
          }
      }
      e.setAttribute(t, a);
    }
  }
  function Ni(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, a);
    }
  }
  function ca(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, l);
    }
  }
  function un(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Qv(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Sb(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var i = l.get, c = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(v) {
          a = "" + v, c.call(this, v);
        }
      }), Object.defineProperty(e, t, { enumerable: l.enumerable }), {
        getValue: function() {
          return a;
        },
        setValue: function(v) {
          a = "" + v;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Uc(e) {
    if (!e._valueTracker) {
      var t = Qv(e) ? "checked" : "value";
      e._valueTracker = Sb(e, t, "" + e[t]);
    }
  }
  function Fv(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Qv(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var Eb = /[\n"\\]/g;
  function _n(e) {
    return e.replace(Eb, function(t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Vc(e, t, a, l, i, c, v, y) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + un(t)) : e.value !== "" + un(t) && (e.value = "" + un(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? Zc(e, un(e.value)) : Zc(e, un(t)) : a != null ? Zc(e, un(a)) : l != null && e.removeAttribute("value"), i == null && c != null && (e.defaultChecked = !!c), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + un(y) : e.removeAttribute("name");
  }
  function Kv(e, t, a, l, i, c, v, y) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Uc(e);
        return;
      }
      a = a != null ? "" + un(a) : "", t = t != null ? "" + un(t) : a, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = y ? e.checked : !!l, e.defaultChecked = !!l, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), Uc(e);
  }
  function Zc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function rl(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < a.length; i++) t["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++) i = t.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + un(a), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, l && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Jv(e, t, a) {
    if (t != null && (t = "" + un(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + un(a) : "";
  }
  function Iv(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(s(92));
        if (Le(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        a = l;
      }
      a ??= "", t = a;
    }
    a = un(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Uc(e);
  }
  function ll(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ob = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function Pv(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Ob.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Wv(e, t, a) {
    if (t != null && typeof t != "object") throw Error(s(62));
    if (e = e.style, a != null) {
      for (var l in a) !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", qe = !0);
      for (var i in t) l = t[i], t.hasOwnProperty(i) && a[i] !== l && (Pv(e, i, l), qe = !0);
    } else for (var c in t) t.hasOwnProperty(c) && Pv(e, c, t[c]);
  }
  function Bc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var zb = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Ab = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ci(e) {
    return Ab.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Gn() {
  }
  var Hc = null;
  function $c(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ul = null, il = null;
  function em(e) {
    var t = tl(e);
    if (t && (e = t.stateNode)) {
      var a = e[It] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Vc(e, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll('input[name="' + _n("" + t) + '"][type="radio"]'), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var i = l[It] || null;
                if (!i) throw Error(s(90));
                Vc(l, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
              }
            }
            for (t = 0; t < a.length; t++) l = a[t], l.form === e.form && Fv(l);
          }
          break e;
        case "textarea":
          Jv(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && rl(e, !!a.multiple, t, !1);
      }
    }
  }
  var Lc = !1;
  function tm(e, t, a) {
    if (Lc) return e(t, a);
    Lc = !0;
    try {
      return e(t);
    } finally {
      if (Lc = !1, (ul !== null || il !== null) && (Ro(), ul && (t = ul, e = il, il = ul = null, em(t), e)))
        for (t = 0; t < e.length; t++) em(e[t]);
    }
  }
  function vu(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[It] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(s(231, t, typeof a));
    return a;
  }
  var sa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), qc = !1;
  if (sa) try {
    var mu = {};
    Object.defineProperty(mu, "passive", { get: function() {
      qc = !0;
    } }), window.addEventListener("test", mu, mu), window.removeEventListener("test", mu, mu);
  } catch {
    qc = !1;
  }
  var xa = null, kc = null, Ri = null;
  function nm() {
    if (Ri) return Ri;
    var e, t = kc, a = t.length, l, i = "value" in xa ? xa.value : xa.textContent, c = i.length;
    for (e = 0; e < a && t[e] === i[e]; e++) ;
    var v = a - e;
    for (l = 1; l <= v && t[a - l] === i[c - l]; l++) ;
    return Ri = i.slice(e, 1 < l ? 1 - l : void 0);
  }
  function wi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Di() {
    return !0;
  }
  function am() {
    return !1;
  }
  function kt(e) {
    function t(a, l, i, c, v) {
      this._reactName = a, this._targetInst = i, this.type = l, this.nativeEvent = c, this.target = v, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (a = e[y], this[y] = a ? a(c) : c[y]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Di : am, this.isPropagationStopped = am, this;
    }
    return ve(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Di);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Di);
      },
      persist: function() {
      },
      isPersistent: Di
    }), t;
  }
  var Ma = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, xi = kt(Ma), hu = ve({}, Ma, {
    view: 0,
    detail: 0
  }), Tb = kt(hu), Yc, Gc, yu, Mi = ve({}, hu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Qc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== yu && (yu && e.type === "mousemove" ? (Yc = e.screenX - yu.screenX, Gc = e.screenY - yu.screenY) : Gc = Yc = 0, yu = e), Yc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Gc;
    }
  }), rm = kt(Mi), Nb = kt(ve({}, Mi, { dataTransfer: 0 })), Xc = kt(ve({}, hu, { relatedTarget: 0 })), Cb = kt(ve({}, Ma, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  })), Rb = kt(ve({}, Ma, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } })), lm = kt(ve({}, Ma, { data: 0 })), wb = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Db = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, xb = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Mb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = xb[e]) ? !!t[e] : !1;
  }
  function Qc() {
    return Mb;
  }
  var jb = kt(ve({}, hu, {
    key: function(e) {
      if (e.key) {
        var t = wb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = wi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Db[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Qc,
    charCode: function(e) {
      return e.type === "keypress" ? wi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? wi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  })), um = kt(ve({}, Mi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  })), Ub = kt(ve({}, Ma, { submitter: 0 })), Vb = kt(ve({}, hu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Qc
  })), Zb = kt(ve({}, Ma, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  })), Bb = kt(ve({}, Mi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  })), Hb = kt(ve({}, Ma, {
    newState: 0,
    oldState: 0,
    source: 0
  })), $b = [
    9,
    13,
    27,
    32
  ], Fc = sa && "CompositionEvent" in window, pu = null;
  sa && "documentMode" in document && (pu = document.documentMode);
  var Lb = sa && "TextEvent" in window && !pu, im = sa && (!Fc || pu && 8 < pu && 11 >= pu), om = " ", cm = !1;
  function sm(e, t) {
    switch (e) {
      case "keyup":
        return $b.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function fm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ol = !1;
  function qb(e, t) {
    switch (e) {
      case "compositionend":
        return fm(t);
      case "keypress":
        return t.which !== 32 ? null : (cm = !0, om);
      case "textInput":
        return e = t.data, e === om && cm ? null : e;
      default:
        return null;
    }
  }
  function kb(e, t) {
    if (ol) return e === "compositionend" || !Fc && sm(e, t) ? (e = nm(), Ri = kc = xa = null, ol = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return im && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Yb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function dm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Yb[e.type] : t === "textarea";
  }
  function vm(e, t, a, l) {
    ul ? il ? il.push(l) : il = [l] : ul = l, t = Uo(t, "onChange"), 0 < t.length && (a = new xi("onChange", "change", null, a, l), e.push({
      event: a,
      listeners: t
    }));
  }
  var gu = null, _u = null;
  function Gb(e) {
    ey(e, 0);
  }
  function ji(e) {
    if (Fv(du(e))) return e;
  }
  function mm(e, t) {
    if (e === "change") return t;
  }
  var hm = !1;
  if (sa) {
    var Kc;
    if (sa) {
      var Jc = "oninput" in document;
      if (!Jc) {
        var ym = document.createElement("div");
        ym.setAttribute("oninput", "return;"), Jc = typeof ym.oninput == "function";
      }
      Kc = Jc;
    } else Kc = !1;
    hm = Kc && (!document.documentMode || 9 < document.documentMode);
  }
  function pm() {
    gu && (gu.detachEvent("onpropertychange", gm), _u = gu = null);
  }
  function gm(e) {
    if (e.propertyName === "value" && ji(_u)) {
      var t = [];
      vm(t, _u, e, $c(e)), tm(Gb, t);
    }
  }
  function Xb(e, t, a) {
    e === "focusin" ? (pm(), gu = t, _u = a, gu.attachEvent("onpropertychange", gm)) : e === "focusout" && pm();
  }
  function Qb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ji(_u);
  }
  function Fb(e, t) {
    if (e === "click") return ji(t);
  }
  function Kb(e, t) {
    if (e === "input" || e === "change") return ji(t);
  }
  function Jb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var on = typeof Object.is == "function" ? Object.is : Jb;
  function bu(e, t) {
    if (on(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var i = a[l];
      if (!ou.call(t, i) || !on(e[i], t[i])) return !1;
    }
    return !0;
  }
  function Ic(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _m(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function bm(e, t) {
    var a = _m(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t) return {
          node: a,
          offset: t - e
        };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = _m(a);
    }
  }
  function Sm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Sm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Em(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ic(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ic(e.document);
    }
    return t;
  }
  function Pc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ib = sa && "documentMode" in document && 11 >= document.documentMode, cl = null, Wc = null, Su = null, es = !1;
  function Om(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    es || cl == null || cl !== Ic(l) || (l = cl, "selectionStart" in l && Pc(l) ? l = {
      start: l.selectionStart,
      end: l.selectionEnd
    } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Su && bu(Su, l) || (Su = l, l = Uo(Wc, "onSelect"), 0 < l.length && (t = new xi("onSelect", "select", null, t, a), e.push({
      event: t,
      listeners: l
    }), t.target = cl)));
  }
  function gr(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var sl = {
    animationend: gr("Animation", "AnimationEnd"),
    animationiteration: gr("Animation", "AnimationIteration"),
    animationstart: gr("Animation", "AnimationStart"),
    transitionrun: gr("Transition", "TransitionRun"),
    transitionstart: gr("Transition", "TransitionStart"),
    transitioncancel: gr("Transition", "TransitionCancel"),
    transitionend: gr("Transition", "TransitionEnd")
  }, ts = {}, zm = {};
  sa && (zm = document.createElement("div").style, "AnimationEvent" in window || (delete sl.animationend.animation, delete sl.animationiteration.animation, delete sl.animationstart.animation), "TransitionEvent" in window || delete sl.transitionend.transition);
  function _r(e) {
    if (ts[e]) return ts[e];
    if (!sl[e]) return e;
    var t = sl[e], a;
    for (a in t) if (t.hasOwnProperty(a) && a in zm) return ts[e] = t[a];
    return e;
  }
  var Am = _r("animationend"), Tm = _r("animationiteration"), Nm = _r("animationstart"), Pb = _r("transitionrun"), Wb = _r("transitionstart"), e1 = _r("transitioncancel"), Cm = _r("transitionend"), Rm = /* @__PURE__ */ new Map(), ns = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  ns.push("scrollEnd");
  function Un(e, t) {
    Rm.set(e, t), pr(t, [e]);
  }
  var t1 = 0;
  function fa(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Hn.identifierPrefix;
    var a = t1++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function wm(e) {
    if (e == null || typeof e == "string") return e;
    var t = null, a = wl;
    if (a !== null) for (var l = 0; l < a.length; l++) {
      var i = e[a[l]];
      if (i != null) {
        if (i === "none") return "none";
        t = t == null ? i : t + (" " + i);
      }
    }
    return t ?? e.default;
  }
  function da(e, t) {
    return e = wm(e), t = wm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Ui = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, bn = [], fl = 0, as = 0;
  function Vi() {
    for (var e = fl, t = as = fl = 0; t < e; ) {
      var a = bn[t];
      bn[t++] = null;
      var l = bn[t];
      bn[t++] = null;
      var i = bn[t];
      bn[t++] = null;
      var c = bn[t];
      if (bn[t++] = null, l !== null && i !== null) {
        var v = l.pending;
        v === null ? i.next = i : (i.next = v.next, v.next = i), l.pending = i;
      }
      c !== 0 && Dm(a, i, c);
    }
  }
  function Zi(e, t, a, l) {
    bn[fl++] = e, bn[fl++] = t, bn[fl++] = a, bn[fl++] = l, as |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function rs(e, t, a, l) {
    return Zi(e, t, a, l), Bi(e);
  }
  function br(e, t) {
    return Zi(e, null, null, t), Bi(e);
  }
  function Dm(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var i = !1, c = e.return; c !== null; ) c.childLanes |= a, l = c.alternate, l !== null && (l.childLanes |= a), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (i = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, i && t !== null && (i = 31 - G(a), e = c.hiddenUpdates, l = e[i], l === null ? e[i] = [t] : l.push(t), t.lane = a | 536870912), c) : null;
  }
  function Bi(e) {
    if (50 < ku) throw ku = 0, Co = null, Error(s(185));
    for (var t = e.return; t !== null; ) e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var dl = {};
  function n1(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pt(e, t, a, l) {
    return new n1(e, t, a, l);
  }
  function ls(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function va(e, t) {
    var a = e.alternate;
    return a === null ? (a = Pt(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function xm(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Hi(e, t, a, l, i, c) {
    var v = 0;
    if (l = e, typeof l == "function") ls(l) && (v = 1);
    else if (typeof l == "string") v = CS(e, a, ln.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else e: switch (l) {
      case Lt:
        return e = Pt(31, a, t, i), e.elementType = Lt, e.lanes = c, e;
      case le:
        return Sr(a.children, i, c, t);
      case ie:
        v = 8, i |= 24;
        break;
      case re:
        return e = Pt(12, a, t, i | 2), e.elementType = re, e.lanes = c, e;
      case de:
        return e = Pt(13, a, t, i), e.elementType = de, e.lanes = c, e;
      case Re:
        return e = Pt(19, a, t, i), e.elementType = Re, e.lanes = c, e;
      case qn:
      case T:
        return e = i | 32, e = Pt(30, a, t, e), e.elementType = T, e.lanes = c, e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }, e;
      default:
        if (typeof l == "object" && l !== null) switch (l.$$typeof) {
          case Y:
            v = 10;
            break e;
          case se:
            v = 9;
            break e;
          case me:
            v = 11;
            break e;
          case ke:
            v = 14;
            break e;
          case vt:
            v = 16, l = null;
            break e;
        }
        v = 29, a = Error(s(130, e === null ? "null" : typeof e, "")), l = null;
    }
    return t = Pt(v, a, t, i), t.elementType = e, t.type = l, t.lanes = c, t;
  }
  function Sr(e, t, a, l) {
    return e = Pt(7, e, l, t), e.lanes = a, e;
  }
  function us(e, t, a) {
    return e = Pt(6, e, null, t), e.lanes = a, e;
  }
  function Mm(e) {
    var t = Pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function is(e, t, a) {
    return t = Pt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var jm = /* @__PURE__ */ new WeakMap();
  function Sn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = jm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Jr(t)
      }, jm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Jr(t)
    };
  }
  var vl = [], ml = 0, $i = null, Eu = 0, En = [], On = 0, ja = null, Xn = 1, Qn = "";
  function ma(e, t) {
    vl[ml++] = Eu, vl[ml++] = $i, $i = e, Eu = t;
  }
  function Um(e, t, a) {
    En[On++] = Xn, En[On++] = Qn, En[On++] = ja, ja = e;
    var l = Xn;
    e = Qn;
    var i = 32 - G(l) - 1;
    l &= ~(1 << i), a += 1;
    var c = 32 - G(t) + i;
    if (30 < c) {
      var v = i - i % 5;
      c = (l & (1 << v) - 1).toString(32), l >>= v, i -= v, Xn = 1 << 32 - G(t) + i | a << i | l, Qn = c + e;
    } else Xn = 1 << c | a << i | l, Qn = e;
  }
  function Li(e) {
    e.return !== null && (ma(e, 1), Um(e, 1, 0));
  }
  function os(e) {
    for (; e === $i; ) $i = vl[--ml], vl[ml] = null, Eu = vl[--ml], vl[ml] = null;
    for (; e === ja; ) ja = En[--On], En[On] = null, Qn = En[--On], En[On] = null, Xn = En[--On], En[On] = null;
  }
  function Vm(e, t) {
    En[On++] = Xn, En[On++] = Qn, En[On++] = ja, Xn = t.id, Qn = t.overflow, ja = e;
  }
  var Tt = null, et = null, xe = !1, Ua = null, zn = !1, cs = Error(s(519));
  function Va(e) {
    throw Ou(Sn(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), cs;
  }
  function Zm(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[xt] = e, t[It] = l, a) {
      case "dialog":
        je("cancel", t), je("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        je("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Gu.length; a++) je(Gu[a], t);
        break;
      case "source":
        je("error", t);
        break;
      case "img":
      case "image":
      case "link":
        je("error", t), je("load", t);
        break;
      case "details":
        je("toggle", t);
        break;
      case "input":
        je("invalid", t), Kv(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
        break;
      case "select":
        je("invalid", t);
        break;
      case "textarea":
        je("invalid", t), Iv(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || ry(t.textContent, a) ? (l.popover != null && (je("beforetoggle", t), je("toggle", t)), l.onScroll != null && je("scroll", t), l.onScrollEnd != null && je("scrollend", t), l.onClick != null && (t.onclick = Gn), t = !0) : t = !1, t || Va(e, !0);
  }
  function qi(e) {
    for (Tt = e.return; Tt; ) switch (Tt.tag) {
      case 5:
      case 31:
      case 13:
        zn = !1;
        return;
      case 27:
      case 3:
        zn = !0;
        return;
      default:
        Tt = Tt.return;
    }
  }
  function hl(e) {
    if (e !== Tt) return !1;
    if (!xe) return qi(e), xe = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || $f(e.type, e.memoizedProps)), a = !a), a && et && Va(e), qi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      et = zy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      et = zy(e);
    } else t === 27 ? (t = et, Pa(e.type) ? (e = Kf, Kf = null, et = e) : et = t) : et = Tt ? Tn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Er() {
    et = Tt = null, xe = !1;
  }
  function ss() {
    var e = Ua;
    return e !== null && (tn === null ? tn = e : tn.push.apply(tn, e), Ua = null), e;
  }
  function Ou(e) {
    Ua === null ? Ua = [e] : Ua.push(e);
  }
  var fs = rn(null), Or = null, ha = null;
  function Za(e, t, a) {
    Ie(fs, t._currentValue), t._currentValue = a;
  }
  function ya(e) {
    e._currentValue = fs.current, rt(fs);
  }
  function ki(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function ds(e, t, a, l) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var c = i.dependencies;
      if (c !== null) {
        var v = i.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var y = c;
          c = i;
          for (var O = 0; O < t.length; O++) if (y.context === t[O]) {
            c.lanes |= a, y = c.alternate, y !== null && (y.lanes |= a), ki(c.return, a, e), l || (v = null);
            break e;
          }
          c = y.next;
        }
      } else if (i.tag === 18) {
        if (v = i.return, v === null) throw Error(s(341));
        v.lanes |= a, c = v.alternate, c !== null && (c.lanes |= a), ki(v, a, e), v = null;
      } else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= a, v = i.alternate, v !== null && (v.lanes |= a), ki(i.return, a, e), v = i.child, v = v !== null ? v.sibling : null) : v = i.child;
      if (v !== null) v.return = i;
      else for (v = i; v !== null; ) {
        if (v === e) {
          v = null;
          break;
        }
        if (i = v.sibling, i !== null) {
          i.return = v.return, v = i;
          break;
        }
        v = v.return;
      }
      i = v;
    }
  }
  function zr(e, t, a, l) {
    e = null;
    for (var i = t, c = !1; i !== null; ) {
      if (!c) {
        if ((i.flags & 524288) !== 0) c = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var v = i.alternate;
        if (v === null) throw Error(s(387));
        if (v = v.memoizedProps, v !== null) {
          var y = i.type;
          on(i.pendingProps.value, v.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (i === Qr.current) {
        if (v = i.alternate, v === null) throw Error(s(387));
        v.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push($l) : e = [$l]);
      }
      i = i.return;
    }
    return e !== null && ds(t, e, a, l), t.flags |= 262144, e !== null;
  }
  function Yi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!on(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Ar(e) {
    Or = e, ha = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Mt(e) {
    return Bm(Or, e);
  }
  function Gi(e, t) {
    return Or === null && Ar(e), Bm(e, t);
  }
  function Bm(e, t) {
    var a = t._currentValue;
    if (t = {
      context: t,
      memoizedValue: a,
      next: null
    }, ha === null) {
      if (e === null) throw Error(s(308));
      ha = t, e.dependencies = {
        lanes: 0,
        firstContext: t
      }, e.flags |= 524288;
    } else ha = ha.next = t;
    return a;
  }
  var a1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, r1 = r.unstable_scheduleCallback, l1 = r.unstable_NormalPriority, _t = {
    $$typeof: Y,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function vs() {
    return {
      controller: new a1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function zu(e) {
    e.refCount--, e.refCount === 0 && r1(l1, function() {
      e.controller.abort();
    });
  }
  function Hm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Au = null;
  function u1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Tu = null, ms = 0, Tr = 0, yl = null;
  function i1(e, t) {
    if (Tu === null) {
      var a = Tu = [];
      ms = 0, Tr = Df(), yl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return ms++, t.then($m, $m), t;
  }
  function $m() {
    if (--ms === 0 && (Au = null, Tu !== null)) {
      yl !== null && (yl.status = "fulfilled");
      var e = Tu;
      Tu = null, Tr = 0, yl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function o1(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        a.push(i);
      }
    };
    return e.then(function() {
      l.status = "fulfilled", l.value = t;
      for (var i = 0; i < a.length; i++) (0, a[i])(t);
    }, function(i) {
      for (l.status = "rejected", l.reason = i, i = 0; i < a.length; i++) (0, a[i])(void 0);
    }), l;
  }
  var Lm = ue.S;
  ue.S = function(e, t) {
    if (M0 = qt(), typeof t == "object" && t !== null && typeof t.then == "function" && i1(e, t), Au !== null) for (var a = jl; a !== null; ) Hm(a, Au), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = jl; l !== null; ) Hm(l, a), l = l.next;
      if (Tr !== 0) {
        l = Au, l === null && (l = Au = []);
        for (var i = 0; i < a.length; i++) {
          var c = a[i];
          l.indexOf(c) === -1 && l.push(c);
        }
      }
    }
    Lm !== null && Lm(e, t);
  };
  var Nr = rn(null);
  function hs() {
    var e = Nr.current;
    return e !== null ? e : We.pooledCache;
  }
  function Xi(e, t) {
    t === null ? Ie(Nr, Nr.current) : Ie(Nr, t.pool);
  }
  function qm() {
    var e = hs();
    return e === null ? null : {
      parent: _t._currentValue,
      pool: e
    };
  }
  var pl = Error(s(460)), ys = Error(s(474)), Qi = Error(s(542)), Fi = { then: function() {
  } };
  function km(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Ym(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Gn, Gn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Xm(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Gn, Gn);
        else {
          if (e = We, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
          e = t, e.status = "pending", e.then(function(l) {
            if (t.status === "pending") {
              var i = t;
              i.status = "fulfilled", i.value = l;
            }
          }, function(l) {
            if (t.status === "pending") {
              var i = t;
              i.status = "rejected", i.reason = l;
            }
          });
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Xm(e), e;
        }
        throw Rr = t, pl;
    }
  }
  function Cr(e) {
    try {
      return (0, e._init)(e._payload);
    } catch (t) {
      throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Rr = t, pl) : t;
    }
  }
  var Rr = null;
  function Gm() {
    if (Rr === null) throw Error(s(459));
    var e = Rr;
    return Rr = null, e;
  }
  function Xm(e) {
    if (e === pl || e === Qi) throw Error(s(483));
  }
  var gl = null, Nu = 0;
  function Ki(e) {
    var t = Nu;
    return Nu += 1, gl === null && (gl = []), Ym(gl, e, t);
  }
  function Ba(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ji(e, t) {
    throw t.$$typeof === ge ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
  }
  function Qm(e) {
    function t(w, A) {
      if (e) {
        var x = w.deletions;
        x === null ? (w.deletions = [A], w.flags |= 16) : x.push(A);
      }
    }
    function a(w, A) {
      if (!e) return null;
      for (; A !== null; ) t(w, A), A = A.sibling;
      return null;
    }
    function l(w) {
      for (var A = /* @__PURE__ */ new Map(); w !== null; ) w.key === null ? A.set(w.index, w) : A.set(w.key, w), w = w.sibling;
      return A;
    }
    function i(w, A) {
      return w = va(w, A), w.index = 0, w.sibling = null, w;
    }
    function c(w, A, x) {
      return w.index = x, e ? (x = w.alternate, x !== null ? (x = x.index, x < A ? (w.flags |= 2, A) : x) : (w.flags |= 134217730, A)) : (w.flags |= 1048576, A);
    }
    function v(w) {
      return e && w.alternate === null && (w.flags |= 134217730), w;
    }
    function y(w, A, x, H) {
      return A === null || A.tag !== 6 ? (A = us(x, w.mode, H), A.return = w, A) : (A = i(A, x), A.return = w, A);
    }
    function O(w, A, x, H) {
      var oe = x.type;
      return oe === le ? (w = U(w, A, x.props.children, H, x.key), Ba(w, x), w) : A !== null && (A.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === vt && Cr(oe) === A.type) ? (A = i(A, x.props), Ba(A, x), A.return = w, A) : (A = Hi(x.type, x.key, x.props, null, w.mode, H), Ba(A, x), A.return = w, A);
    }
    function D(w, A, x, H) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== x.containerInfo || A.stateNode.implementation !== x.implementation ? (A = is(x, w.mode, H), A.return = w, A) : (A = i(A, x.children || []), A.return = w, A);
    }
    function U(w, A, x, H, oe) {
      return A === null || A.tag !== 7 ? (A = Sr(x, w.mode, H, oe), A.return = w, A) : (A = i(A, x), A.return = w, A);
    }
    function $(w, A, x) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint") return A = us("" + A, w.mode, x), A.return = w, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case we:
            return x = Hi(A.type, A.key, A.props, null, w.mode, x), Ba(x, A), x.return = w, x;
          case ne:
            return A = is(A, w.mode, x), A.return = w, A;
          case vt:
            return A = Cr(A), $(w, A, x);
        }
        if (Le(A) || Se(A)) return A = Sr(A, w.mode, x, null), A.return = w, A;
        if (typeof A.then == "function") return $(w, Ki(A), x);
        if (A.$$typeof === Y) return $(w, Gi(w, A), x);
        Ji(w, A);
      }
      return null;
    }
    function R(w, A, x, H) {
      var oe = A !== null ? A.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint") return oe !== null ? null : y(w, A, "" + x, H);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case we:
            return x.key === oe ? O(w, A, x, H) : null;
          case ne:
            return x.key === oe ? D(w, A, x, H) : null;
          case vt:
            return x = Cr(x), R(w, A, x, H);
        }
        if (Le(x) || Se(x)) return oe !== null ? null : U(w, A, x, H, null);
        if (typeof x.then == "function") return R(w, A, Ki(x), H);
        if (x.$$typeof === Y) return R(w, A, Gi(w, x), H);
        Ji(w, x);
      }
      return null;
    }
    function M(w, A, x, H, oe) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint") return w = w.get(x) || null, y(A, w, "" + H, oe);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case we:
            return w = w.get(H.key === null ? x : H.key) || null, O(A, w, H, oe);
          case ne:
            return w = w.get(H.key === null ? x : H.key) || null, D(A, w, H, oe);
          case vt:
            return H = Cr(H), M(w, A, x, H, oe);
        }
        if (Le(H) || Se(H)) return w = w.get(x) || null, U(A, w, H, oe, null);
        if (typeof H.then == "function") return M(w, A, x, Ki(H), oe);
        if (H.$$typeof === Y) return M(w, A, x, Gi(A, H), oe);
        Ji(A, H);
      }
      return null;
    }
    function ae(w, A, x, H) {
      for (var oe = null, Ze = null, ye = A, Oe = A = 0, Et = null; ye !== null && Oe < x.length; Oe++) {
        ye.index > Oe ? (Et = ye, ye = null) : Et = ye.sibling;
        var $e = R(w, ye, x[Oe], H);
        if ($e === null) {
          ye === null && (ye = Et);
          break;
        }
        e && ye && $e.alternate === null && t(w, ye), A = c($e, A, Oe), Ze === null ? oe = $e : Ze.sibling = $e, Ze = $e, ye = Et;
      }
      if (Oe === x.length) return a(w, ye), xe && ma(w, Oe), oe;
      if (ye === null) {
        for (; Oe < x.length; Oe++) ye = $(w, x[Oe], H), ye !== null && (A = c(ye, A, Oe), Ze === null ? oe = ye : Ze.sibling = ye, Ze = ye);
        return xe && ma(w, Oe), oe;
      }
      for (ye = l(ye); Oe < x.length; Oe++) Et = M(ye, w, Oe, x[Oe], H), Et !== null && (e && ($e = Et.alternate, $e !== null && ye.delete($e.key === null ? Oe : $e.key)), A = c(Et, A, Oe), Ze === null ? oe = Et : Ze.sibling = Et, Ze = Et);
      return e && ye.forEach(function(ar) {
        return t(w, ar);
      }), xe && ma(w, Oe), oe;
    }
    function fe(w, A, x, H) {
      if (x == null) throw Error(s(151));
      for (var oe = null, Ze = null, ye = A, Oe = A = 0, Et = null, $e = x.next(); ye !== null && !$e.done; Oe++, $e = x.next()) {
        ye.index > Oe ? (Et = ye, ye = null) : Et = ye.sibling;
        var ar = R(w, ye, $e.value, H);
        if (ar === null) {
          ye === null && (ye = Et);
          break;
        }
        e && ye && ar.alternate === null && t(w, ye), A = c(ar, A, Oe), Ze === null ? oe = ar : Ze.sibling = ar, Ze = ar, ye = Et;
      }
      if ($e.done) return a(w, ye), xe && ma(w, Oe), oe;
      if (ye === null) {
        for (; !$e.done; Oe++, $e = x.next()) $e = $(w, $e.value, H), $e !== null && (A = c($e, A, Oe), Ze === null ? oe = $e : Ze.sibling = $e, Ze = $e);
        return xe && ma(w, Oe), oe;
      }
      for (ye = l(ye); !$e.done; Oe++, $e = x.next()) $e = M(ye, w, Oe, $e.value, H), $e !== null && (e && (Et = $e.alternate, Et !== null && ye.delete(Et.key === null ? Oe : Et.key)), A = c($e, A, Oe), Ze === null ? oe = $e : Ze.sibling = $e, Ze = $e);
      return e && ye.forEach(function($S) {
        return t(w, $S);
      }), xe && ma(w, Oe), oe;
    }
    function Ne(w, A, x, H) {
      if (typeof x == "object" && x !== null && x.type === le && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case we:
            e: {
              for (var oe = x.key; A !== null; ) {
                if (A.key === oe) {
                  if (oe = x.type, oe === le) {
                    if (A.tag === 7) {
                      a(w, A.sibling), H = i(A, x.props.children), Ba(H, x), H.return = w, w = H;
                      break e;
                    }
                  } else if (A.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === vt && Cr(oe) === A.type) {
                    a(w, A.sibling), H = i(A, x.props), Ba(H, x), H.return = w, w = H;
                    break e;
                  }
                  a(w, A);
                  break;
                } else t(w, A);
                A = A.sibling;
              }
              x.type === le ? (H = Sr(x.props.children, w.mode, H, x.key), Ba(H, x), H.return = w, w = H) : (H = Hi(x.type, x.key, x.props, null, w.mode, H), Ba(H, x), H.return = w, w = H);
            }
            return v(w);
          case ne:
            e: {
              for (oe = x.key; A !== null; ) {
                if (A.key === oe) if (A.tag === 4 && A.stateNode.containerInfo === x.containerInfo && A.stateNode.implementation === x.implementation) {
                  a(w, A.sibling), H = i(A, x.children || []), H.return = w, w = H;
                  break e;
                } else {
                  a(w, A);
                  break;
                }
                else t(w, A);
                A = A.sibling;
              }
              H = is(x, w.mode, H), H.return = w, w = H;
            }
            return v(w);
          case vt:
            return x = Cr(x), Ne(w, A, x, H);
        }
        if (Le(x)) return ae(w, A, x, H);
        if (Se(x)) {
          if (oe = Se(x), typeof oe != "function") throw Error(s(150));
          return x = oe.call(x), fe(w, A, x, H);
        }
        if (typeof x.then == "function") return Ne(w, A, Ki(x), H);
        if (x.$$typeof === Y) return Ne(w, A, Gi(w, x), H);
        Ji(w, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, A !== null && A.tag === 6 ? (a(w, A.sibling), H = i(A, x), H.return = w, w = H) : (a(w, A), H = us(x, w.mode, H), H.return = w, w = H), v(w)) : a(w, A);
    }
    return function(w, A, x, H) {
      try {
        Nu = 0;
        var oe = Ne(w, A, x, H);
        return gl = null, oe;
      } catch (ye) {
        if (ye === pl || ye === Qi) throw ye;
        var Ze = Pt(29, ye, null, w.mode);
        return Ze.lanes = H, Ze.return = w, Ze;
      }
    };
  }
  var wr = Qm(!0), Fm = Qm(!1), Ha = !1;
  function ps(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: {
        pending: null,
        lanes: 0,
        hiddenCallbacks: null
      },
      callbacks: null
    };
  }
  function gs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function $a(e) {
    return {
      lane: e,
      tag: 0,
      payload: null,
      callback: null,
      next: null
    };
  }
  function La(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ye & 2) !== 0) {
      var i = l.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), l.pending = t, t = Bi(e), Dm(e, null, a), t;
    }
    return Zi(e, l, t, a), Bi(e);
  }
  function Cu(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Uv(e, a);
    }
  }
  function _s(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var i = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var v = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          c === null ? i = c = v : c = c.next = v, a = a.next;
        } while (a !== null);
        c === null ? i = c = t : c = c.next = t;
      } else i = c = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: c,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var bs = !1;
  function Ru() {
    if (bs) {
      var e = yl;
      if (e !== null) throw e;
    }
  }
  function wu(e, t, a, l) {
    bs = !1;
    var i = e.updateQueue;
    Ha = !1;
    var c = i.firstBaseUpdate, v = i.lastBaseUpdate, y = i.shared.pending;
    if (y !== null) {
      i.shared.pending = null;
      var O = y, D = O.next;
      O.next = null, v === null ? c = D : v.next = D, v = O;
      var U = e.alternate;
      U !== null && (U = U.updateQueue, y = U.lastBaseUpdate, y !== v && (y === null ? U.firstBaseUpdate = D : y.next = D, U.lastBaseUpdate = O));
    }
    if (c !== null) {
      var $ = i.baseState;
      v = 0, U = D = O = null, y = c;
      do {
        var R = y.lane & -536870913, M = R !== y.lane;
        if (M ? (Ve & R) === R : (l & R) === R) {
          R !== 0 && R === Tr && (bs = !0), U !== null && (U = U.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var ae = e, fe = y;
            R = t;
            var Ne = a;
            switch (fe.tag) {
              case 1:
                if (ae = fe.payload, typeof ae == "function") {
                  $ = ae.call(Ne, $, R);
                  break e;
                }
                $ = ae;
                break e;
              case 3:
                ae.flags = ae.flags & -65537 | 128;
              case 0:
                if (ae = fe.payload, R = typeof ae == "function" ? ae.call(Ne, $, R) : ae, R == null) break e;
                $ = ve({}, $, R);
                break e;
              case 2:
                Ha = !0;
            }
          }
          R = y.callback, R !== null && (e.flags |= 64, M && (e.flags |= 8192), M = i.callbacks, M === null ? i.callbacks = [R] : M.push(R));
        } else M = {
          lane: R,
          tag: y.tag,
          payload: y.payload,
          callback: y.callback,
          next: null
        }, U === null ? (D = U = M, O = $) : U = U.next = M, v |= R;
        if (y = y.next, y === null) {
          if (y = i.shared.pending, y === null) break;
          M = y, y = M.next, M.next = null, i.lastBaseUpdate = M, i.shared.pending = null;
        }
      } while (!0);
      U === null && (O = $), i.baseState = O, i.firstBaseUpdate = D, i.lastBaseUpdate = U, c === null && (i.shared.lanes = 0), Fa |= v, e.lanes = v, e.memoizedState = $;
    }
  }
  function Km(e, t) {
    if (typeof e != "function") throw Error(s(191, e));
    e.call(t);
  }
  function Jm(e, t) {
    var a = e.callbacks;
    if (a !== null) for (e.callbacks = null, e = 0; e < a.length; e++) Km(a[e], t);
  }
  var qa = rn(null), Ii = rn(0);
  function Im(e, t) {
    e = Sa, Ie(Ii, e), Ie(qa, t), Sa = e | t.baseLanes;
  }
  function Ss() {
    Ie(Ii, Sa), Ie(qa, qa.current);
  }
  function Es() {
    Sa = Ii.current, rt(qa), rt(Ii);
  }
  var jt = rn(null), $t = null;
  function ka(e) {
    var t = e.alternate;
    Ie(Ut, Ut.current & 1), Ie(jt, e), $t === null && (t === null || qa.current !== null || t.memoizedState !== null) && ($t = e);
  }
  function Os(e) {
    Ie(Ut, Ut.current), Ie(jt, e), $t === null && ($t = e);
  }
  function Pm(e) {
    e.tag === 22 ? (Ie(Ut, Ut.current), Ie(jt, e), $t === null && ($t = e)) : Ya();
  }
  function Ya() {
    Ie(Ut, Ut.current), Ie(jt, jt.current);
  }
  function cn(e) {
    rt(jt), $t === e && ($t = null), rt(Ut);
  }
  var Ut = rn(0);
  function Du(e, t) {
    Ie(jt, jt.current), Ie(Ut, t);
  }
  function zs(e) {
    rt(Ut), rt(jt), $t === e && ($t = null);
  }
  function Pi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Qf(a) || Ff(a))) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var pa = 0, Te = null, Pe = null, bt = null, Wi = !1, _l = !1, Dr = !1, eo = 0, xu = 0, bl = null, c1 = 0;
  function ct() {
    throw Error(s(321));
  }
  function As(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++) if (!on(e[a], t[a])) return !1;
    return !0;
  }
  function Ts(e, t, a, l, i, c) {
    return pa = c, Te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ue.H = e === null || e.memoizedState === null ? Uh : Vh, Dr = !1, c = a(l, i), Dr = !1, _l && (c = eh(t, a, l, i)), Wm(e), c;
  }
  function Wm(e) {
    ue.H = io;
    var t = Pe !== null && Pe.next !== null;
    if (pa = 0, bt = Pe = Te = null, Wi = !1, xu = 0, bl = null, t) throw Error(s(300));
    e === null || St || (e = e.dependencies, e !== null && Yi(e) && (St = !0));
  }
  function eh(e, t, a, l) {
    Te = e;
    var i = 0;
    do {
      if (_l && (bl = null), xu = 0, _l = !1, 25 <= i) throw Error(s(301));
      if (i += 1, bt = Pe = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      ue.H = p1, c = t(a, l);
    } while (_l);
    return c;
  }
  function s1() {
    var e = ue.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Mu(t) : t, e = e.useState()[0], (Pe !== null ? Pe.memoizedState : null) !== e && (Te.flags |= 1024), t;
  }
  function Ns() {
    var e = eo !== 0;
    return eo = 0, e;
  }
  function Cs(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Rs(e) {
    if (Wi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Wi = !1;
    }
    pa = 0, bt = Pe = Te = null, _l = !1, xu = eo = 0, bl = null;
  }
  function Yt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return bt === null ? Te.memoizedState = bt = e : bt = bt.next = e, bt;
  }
  function mt() {
    if (Pe === null) {
      var e = Te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Pe.next;
    var t = bt === null ? Te.memoizedState : bt.next;
    if (t !== null) bt = t, Pe = e;
    else {
      if (e === null)
        throw Te.alternate === null ? Error(s(467)) : Error(s(310));
      Pe = e, e = {
        memoizedState: Pe.memoizedState,
        baseState: Pe.baseState,
        baseQueue: Pe.baseQueue,
        queue: Pe.queue,
        next: null
      }, bt === null ? Te.memoizedState = bt = e : bt = bt.next = e;
    }
    return bt;
  }
  function to() {
    return {
      lastEffect: null,
      events: null,
      stores: null,
      memoCache: null
    };
  }
  function Mu(e) {
    var t = xu;
    return xu += 1, bl === null && (bl = []), e = Ym(bl, e, t), t = Te, (bt === null ? t.memoizedState : bt.next) === null && (t = t.alternate, ue.H = t === null || t.memoizedState === null ? Uh : Vh), e;
  }
  function no(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Mu(e);
      if (e.$$typeof === I) return;
      if (e.$$typeof === Y) return Mt(e);
    }
    throw Error(s(438, String(e)));
  }
  function ws(e) {
    var t = null, a = Te.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = Te.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t ??= {
      data: [],
      index: 0
    }, a === null && (a = to(), Te.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0) for (a = t.data[t.index] = Array(e), l = 0; l < e; l++) a[l] = Kt;
    return t.index++, a;
  }
  function ga(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ao(e) {
    return Ds(mt(), Pe, e);
  }
  function Ds(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = a;
    var i = e.baseQueue, c = l.pending;
    if (c !== null) {
      if (i !== null) {
        var v = i.next;
        i.next = c.next, c.next = v;
      }
      t.baseQueue = i = c, l.pending = null;
    }
    if (c = e.baseState, i === null) e.memoizedState = c;
    else {
      t = i.next;
      var y = v = null, O = null, D = t, U = !1;
      do {
        var $ = D.lane & -536870913;
        if ($ !== D.lane ? (Ve & $) === $ : (pa & $) === $) {
          var R = D.revertLane;
          if (R === 0) O !== null && (O = O.next = {
            lane: 0,
            revertLane: 0,
            gesture: null,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }), $ === Tr && (U = !0);
          else if ((pa & R) === R) {
            D = D.next, R === Tr && (U = !0);
            continue;
          } else $ = {
            lane: 0,
            revertLane: D.revertLane,
            gesture: null,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, O === null ? (y = O = $, v = c) : O = O.next = $, Te.lanes |= R, Fa |= R;
          $ = D.action, Dr && a(c, $), c = D.hasEagerState ? D.eagerState : a(c, $);
        } else R = {
          lane: $,
          revertLane: D.revertLane,
          gesture: D.gesture,
          action: D.action,
          hasEagerState: D.hasEagerState,
          eagerState: D.eagerState,
          next: null
        }, O === null ? (y = O = R, v = c) : O = O.next = R, Te.lanes |= $, Fa |= $;
        D = D.next;
      } while (D !== null && D !== t);
      if (O === null ? v = c : O.next = y, !on(c, e.memoizedState) && (St = !0, U && (a = yl, a !== null))) throw a;
      e.memoizedState = c, e.baseState = v, e.baseQueue = O, l.lastRenderedState = c;
    }
    return i === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function xs(e) {
    var t = mt(), a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, i = a.pending, c = t.memoizedState;
    if (i !== null) {
      a.pending = null;
      var v = i = i.next;
      do
        c = e(c, v.action), v = v.next;
      while (v !== i);
      on(c, t.memoizedState) || (St = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), a.lastRenderedState = c;
    }
    return [c, l];
  }
  function th(e, t, a) {
    var l = Te, i = mt(), c = xe;
    if (c) {
      if (a === void 0) throw Error(s(407));
      a = a();
    } else a = t();
    var v = !on((Pe || i).memoizedState, a);
    if (v && (i.memoizedState = a, St = !0), i = i.queue, Us(rh.bind(null, l, i, e), [e]), e = i.getSnapshot !== t || v || bt !== null && (bt.memoizedState.tag & 1) !== 0, Sl(e ? 9 : 8, { destroy: void 0 }, ah.bind(null, l, i, a, t), null), e) {
      if (l.flags |= 2048, We === null) throw Error(s(349));
      c || (pa & 127) !== 0 || nh(l, t, a);
    }
    return a;
  }
  function nh(e, t, a) {
    e.flags |= 16384, e = {
      getSnapshot: t,
      value: a
    }, t = Te.updateQueue, t === null ? (t = to(), Te.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function ah(e, t, a, l) {
    t.value = a, t.getSnapshot = l, lh(t) && uh(e);
  }
  function rh(e, t, a) {
    return a(function() {
      lh(t) && uh(e);
    });
  }
  function lh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !on(e, a);
    } catch {
      return !0;
    }
  }
  function uh(e) {
    var t = br(e, 2);
    t !== null && nn(t, e, 2);
  }
  function Ms(e) {
    var t = Yt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Dr) {
        F(!0);
        try {
          a();
        } finally {
          F(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ga,
      lastRenderedState: e
    }, t;
  }
  function ih(e, t, a, l) {
    return e.baseState = a, Ds(e, Pe, typeof l == "function" ? l : ga);
  }
  function f1(e, t, a, l, i) {
    if (uo(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          c.listeners.push(v);
        }
      };
      ue.T !== null ? a(!0) : c.isTransition = !1, l(c), a = t.pending, a === null ? (c.next = t.pending = c, oh(t, c)) : (c.next = a.next, t.pending = a.next = c);
    }
  }
  function oh(e, t) {
    var a = t.action, l = t.payload, i = e.state;
    if (t.isTransition) {
      var c = ue.T, v = {};
      v.types = c !== null ? c.types : null, ue.T = v;
      try {
        var y = a(i, l), O = ue.S;
        O !== null && O(v, y), ch(e, t, y);
      } catch (D) {
        js(e, t, D);
      } finally {
        c !== null && v.types !== null && (c.types = v.types), ue.T = c;
      }
    } else try {
      c = a(i, l), ch(e, t, c);
    } catch (D) {
      js(e, t, D);
    }
  }
  function ch(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(l) {
      sh(e, t, l);
    }, function(l) {
      return js(e, t, l);
    }) : sh(e, t, a);
  }
  function sh(e, t, a) {
    t.status = "fulfilled", t.value = a, fh(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, oh(e, a)));
  }
  function js(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, fh(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function fh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function dh(e, t) {
    return t;
  }
  function vh(e, t) {
    if (xe) {
      var a = We.formState;
      if (a !== null) {
        e: {
          var l = Te;
          if (xe) {
            if (et) {
              t: {
                for (var i = et, c = zn; i.nodeType !== 8; ) {
                  if (!c) {
                    i = null;
                    break t;
                  }
                  if (i = Tn(i.nextSibling), i === null) {
                    i = null;
                    break t;
                  }
                }
                c = i.data, i = c === "F!" || c === "F" ? i : null;
              }
              if (i) {
                et = Tn(i.nextSibling), l = i.data === "F!";
                break e;
              }
            }
            Va(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = Yt(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: dh,
      lastRenderedState: t
    }, a.queue = l, a = xh.bind(null, Te, l), l.dispatch = a, l = Ms(!1), c = $s.bind(null, Te, !1, l.queue), l = Yt(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = i, a = f1.bind(null, Te, i, c, a), i.dispatch = a, l.memoizedState = e, [
      t,
      a,
      !1
    ];
  }
  function mh(e) {
    return hh(mt(), Pe, e);
  }
  function hh(e, t, a) {
    if (t = Ds(e, t, dh)[0], e = ao(ga)[0], typeof t == "object" && t !== null && typeof t.then == "function") try {
      var l = Mu(t);
    } catch (v) {
      throw v === pl ? Qi : v;
    }
    else l = t;
    t = mt();
    var i = t.queue, c = i.dispatch;
    return a !== t.memoizedState && (Te.flags |= 2048, Sl(9, { destroy: void 0 }, d1.bind(null, i, a), null)), [
      l,
      c,
      e
    ];
  }
  function d1(e, t) {
    e.action = t;
  }
  function yh(e) {
    var t = mt(), a = Pe;
    if (a !== null) return hh(t, a, e);
    mt(), t = t.memoizedState, a = mt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [
      t,
      l,
      !1
    ];
  }
  function Sl(e, t, a, l) {
    return e = {
      tag: e,
      create: a,
      deps: l,
      inst: t,
      next: null
    }, t = Te.updateQueue, t === null && (t = to(), Te.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function ph() {
    return mt().memoizedState;
  }
  function ro(e, t, a, l) {
    var i = Yt();
    Te.flags |= e, i.memoizedState = Sl(1 | t, { destroy: void 0 }, a, l === void 0 ? null : l);
  }
  function lo(e, t, a, l) {
    var i = mt();
    l = l === void 0 ? null : l;
    var c = i.memoizedState.inst;
    Pe !== null && l !== null && As(l, Pe.memoizedState.deps) ? i.memoizedState = Sl(t, c, a, l) : (Te.flags |= e, i.memoizedState = Sl(1 | t, c, a, l));
  }
  function gh(e, t) {
    ro(8390656, 8, e, t);
  }
  function Us(e, t) {
    lo(2048, 8, e, t);
  }
  function v1(e) {
    Te.flags |= 4;
    var t = Te.updateQueue;
    if (t === null) t = to(), Te.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function _h(e) {
    var t = mt().memoizedState;
    return v1({
      ref: t,
      nextImpl: e
    }), function() {
      if ((Ye & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function bh(e, t) {
    return lo(4, 2, e, t);
  }
  function Sh(e, t) {
    return lo(4, 4, e, t);
  }
  function Eh(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Oh(e, t, a) {
    a = a != null ? a.concat([e]) : null, lo(4, 4, Eh.bind(null, t, e), a);
  }
  function Vs() {
  }
  function zh(e, t) {
    var a = mt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && As(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Ah(e, t) {
    var a = mt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && As(t, l[1])) return l[0];
    if (l = e(), Dr) {
      F(!0);
      try {
        e();
      } finally {
        F(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function Zs(e, t, a) {
    return a === void 0 || (pa & 1073741824) !== 0 && (Ve & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = U0(), Te.lanes |= e, Fa |= e, a);
  }
  function Th(e, t, a, l) {
    return on(a, t) ? a : qa.current !== null ? (e = Zs(e, a, l), on(e, t) || (St = !0), e) : (pa & 106) === 0 || (pa & 1073741824) !== 0 && (Ve & 261930) === 0 ? (St = !0, e.memoizedState = a) : (e = U0(), Te.lanes |= e, Fa |= e, t);
  }
  function Nh(e, t, a, l, i) {
    var c = Ee.p;
    Ee.p = c !== 0 && 8 > c ? c : 8;
    var v = ue.T, y = {};
    y.types = v !== null ? v.types : null, ue.T = y, $s(e, !1, t, a);
    try {
      var O = i(), D = ue.S;
      D !== null && D(y, O), O !== null && typeof O == "object" && typeof O.then == "function" ? ju(e, t, o1(O, l), vn(e)) : ju(e, t, l, vn(e));
    } catch (U) {
      ju(e, t, {
        then: function() {
        },
        status: "rejected",
        reason: U
      }, vn());
    } finally {
      Ee.p = c, v !== null && y.types !== null && (v.types = y.types), ue.T = v;
    }
  }
  function m1() {
  }
  function Bs(e, t, a, l) {
    if (e.tag !== 5) throw Error(s(476));
    Nh(e, Ch(e).queue, t, jn, a === null ? m1 : function() {
      return Rh(e), a(l);
    });
  }
  function Ch(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: jn,
      baseState: jn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ga,
        lastRenderedState: jn
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ga,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Rh(e) {
    var t = Ch(e);
    t.next === null && (t = e.alternate.memoizedState), ju(e, t.next.queue, {}, vn());
  }
  function Hs() {
    return Mt($l);
  }
  function wh() {
    return mt().memoizedState;
  }
  function Dh() {
    return mt().memoizedState;
  }
  function h1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = vn();
          e = $a(a);
          var l = La(t, e, a);
          l !== null && (nn(l, t, a), Cu(l, t, a)), t = { cache: vs() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function y1(e, t, a) {
    var l = vn();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uo(e) ? Mh(t, a) : (a = rs(e, t, a, l), a !== null && (nn(a, e, l), jh(a, t, l)));
  }
  function xh(e, t, a) {
    ju(e, t, a, vn());
  }
  function ju(e, t, a, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (uo(e)) Mh(t, i);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var v = t.lastRenderedState, y = c(v, a);
        if (i.hasEagerState = !0, i.eagerState = y, on(y, v)) return Zi(e, t, i, 0), We === null && Vi(), !1;
      } catch {
      }
      if (a = rs(e, t, i, l), a !== null) return nn(a, e, l), jh(a, t, l), !0;
    }
    return !1;
  }
  function $s(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Df(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uo(e)) {
      if (t) throw Error(s(479));
    } else t = rs(e, a, l, 2), t !== null && nn(t, e, 2);
  }
  function uo(e) {
    var t = e.alternate;
    return e === Te || t !== null && t === Te;
  }
  function Mh(e, t) {
    _l = Wi = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function jh(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Uv(e, a);
    }
  }
  var io = {
    readContext: Mt,
    use: no,
    useCallback: ct,
    useContext: ct,
    useEffect: ct,
    useImperativeHandle: ct,
    useLayoutEffect: ct,
    useInsertionEffect: ct,
    useMemo: ct,
    useReducer: ct,
    useRef: ct,
    useState: ct,
    useDebugValue: ct,
    useDeferredValue: ct,
    useTransition: ct,
    useSyncExternalStore: ct,
    useId: ct,
    useHostTransitionStatus: ct,
    useFormState: ct,
    useActionState: ct,
    useOptimistic: ct,
    useMemoCache: ct,
    useCacheRefresh: ct,
    useEffectEvent: ct
  }, Uh = {
    readContext: Mt,
    use: no,
    useCallback: function(e, t) {
      return Yt().memoizedState = [e, t === void 0 ? null : t], e;
    },
    useContext: Mt,
    useEffect: gh,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, ro(4194308, 4, Eh.bind(null, t, e), a);
    },
    useLayoutEffect: function(e, t) {
      return ro(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      ro(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Yt();
      t = t === void 0 ? null : t;
      var l = e();
      if (Dr) {
        F(!0);
        try {
          e();
        } finally {
          F(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Yt();
      if (a !== void 0) {
        var i = a(t);
        if (Dr) {
          F(!0);
          try {
            a(t);
          } finally {
            F(!1);
          }
        }
      } else i = t;
      return l.memoizedState = l.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, l.queue = e, e = e.dispatch = y1.bind(null, Te, e), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Yt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ms(e);
      var t = e.queue, a = xh.bind(null, Te, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Vs,
    useDeferredValue: function(e, t) {
      return Zs(Yt(), e, t);
    },
    useTransition: function() {
      var e = Ms(!1);
      return e = Nh.bind(null, Te, e.queue, !0, !1), Yt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = Te, i = Yt();
      if (xe) {
        if (a === void 0) throw Error(s(407));
        a = a();
      } else {
        if (a = t(), We === null) throw Error(s(349));
        (Ve & 127) !== 0 || nh(l, t, a);
      }
      i.memoizedState = a;
      var c = {
        value: a,
        getSnapshot: t
      };
      return i.queue = c, gh(rh.bind(null, l, c, e), [e]), l.flags |= 2048, Sl(9, { destroy: void 0 }, ah.bind(null, l, c, a, t), null), a;
    },
    useId: function() {
      var e = Yt(), t = We.identifierPrefix;
      if (xe) {
        var a = Qn, l = Xn;
        a = (l & ~(1 << 32 - G(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = eo++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else a = c1++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Hs,
    useFormState: vh,
    useActionState: vh,
    useOptimistic: function(e) {
      var t = Yt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = $s.bind(null, Te, !0, a), a.dispatch = t, [e, t];
    },
    useMemoCache: ws,
    useCacheRefresh: function() {
      return Yt().memoizedState = h1.bind(null, Te);
    },
    useEffectEvent: function(e) {
      var t = Yt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ye & 2) !== 0) throw Error(s(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Vh = {
    readContext: Mt,
    use: no,
    useCallback: zh,
    useContext: Mt,
    useEffect: Us,
    useImperativeHandle: Oh,
    useInsertionEffect: bh,
    useLayoutEffect: Sh,
    useMemo: Ah,
    useReducer: ao,
    useRef: ph,
    useState: function() {
      return ao(ga);
    },
    useDebugValue: Vs,
    useDeferredValue: function(e, t) {
      return Th(mt(), Pe.memoizedState, e, t);
    },
    useTransition: function() {
      var e = ao(ga)[0], t = mt().memoizedState;
      return [typeof e == "boolean" ? e : Mu(e), t];
    },
    useSyncExternalStore: th,
    useId: wh,
    useHostTransitionStatus: Hs,
    useFormState: mh,
    useActionState: mh,
    useOptimistic: function(e, t) {
      return ih(mt(), Pe, e, t);
    },
    useMemoCache: ws,
    useCacheRefresh: Dh,
    useEffectEvent: _h
  }, p1 = {
    readContext: Mt,
    use: no,
    useCallback: zh,
    useContext: Mt,
    useEffect: Us,
    useImperativeHandle: Oh,
    useInsertionEffect: bh,
    useLayoutEffect: Sh,
    useMemo: Ah,
    useReducer: xs,
    useRef: ph,
    useState: function() {
      return xs(ga);
    },
    useDebugValue: Vs,
    useDeferredValue: function(e, t) {
      var a = mt();
      return Pe === null ? Zs(a, e, t) : Th(a, Pe.memoizedState, e, t);
    },
    useTransition: function() {
      var e = xs(ga)[0], t = mt().memoizedState;
      return [typeof e == "boolean" ? e : Mu(e), t];
    },
    useSyncExternalStore: th,
    useId: wh,
    useHostTransitionStatus: Hs,
    useFormState: yh,
    useActionState: yh,
    useOptimistic: function(e, t) {
      var a = mt();
      return Pe !== null ? ih(a, Pe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: ws,
    useCacheRefresh: Dh,
    useEffectEvent: _h
  };
  function Ls(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : ve({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var qs = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = vn(), i = $a(l);
      i.payload = t, a != null && (i.callback = a), t = La(e, i, l), t !== null && (nn(t, e, l), Cu(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = vn(), i = $a(l);
      i.tag = 1, i.payload = t, a != null && (i.callback = a), t = La(e, i, l), t !== null && (nn(t, e, l), Cu(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = vn(), l = $a(a);
      l.tag = 2, t != null && (l.callback = t), t = La(e, l, a), t !== null && (nn(t, e, a), Cu(t, e, a));
    }
  };
  function Zh(e, t, a, l, i, c, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, c, v) : t.prototype && t.prototype.isPureReactComponent ? !bu(a, l) || !bu(i, c) : !0;
  }
  function Bh(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && qs.enqueueReplaceState(t, t.state, null);
  }
  function xr(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t) l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = ve({}, a));
      for (var i in e) a[i] === void 0 && (a[i] = e[i]);
    }
    return a;
  }
  function Hh(e) {
    Ui(e);
  }
  function $h(e) {
    console.error(e);
  }
  function Lh(e) {
    Ui(e);
  }
  function oo(e, t) {
    try {
      (0, e.onUncaughtError)(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function qh(e, t, a) {
    try {
      (0, e.onCaughtError)(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function ks(e, t, a) {
    return a = $a(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      oo(e, t);
    }, a;
  }
  function kh(e) {
    return e = $a(e), e.tag = 3, e;
  }
  function Yh(e, t, a, l) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var c = l.value;
      e.payload = function() {
        return i(c);
      }, e.callback = function() {
        qh(t, a, l);
      };
    }
    var v = a.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      qh(t, a, l), typeof i != "function" && (Ka === null ? Ka = /* @__PURE__ */ new Set([this]) : Ka.add(this));
      var y = l.stack;
      this.componentDidCatch(l.value, { componentStack: y !== null ? y : "" });
    });
  }
  function g1(e, t, a, l, i) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && zr(t, a, i, !0), a = jt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return $t === null ? wo() : a.alternate === null && st === 0 && (st = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, l === Fi ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Cf(e, l, i)), !1;
          case 22:
            return a.flags |= 65536, l === Fi ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Cf(e, l, i)), !1;
        }
        throw Error(s(435, a.tag));
      }
      return Cf(e, l, i), wo(), !1;
    }
    if (xe) return t = jt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, l !== cs && (e = Error(s(422), { cause: l }), Ou(Sn(e, a)))) : (l !== cs && (t = Error(s(423), { cause: l }), Ou(Sn(t, a))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, l = Sn(l, a), i = ks(e.stateNode, l, i), _s(e, i), st !== 4 && (st = 2)), !1;
    var c = Error(s(520), { cause: l });
    if (c = Sn(c, a), qu === null ? qu = [c] : qu.push(c), st !== 4 && (st = 2), t === null) return !0;
    l = Sn(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = i & -i, a.lanes |= e, e = ks(a.stateNode, l, e), _s(a, e), !1;
        case 1:
          if (t = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Ka === null || !Ka.has(c)))) return a.flags |= 65536, i &= -i, a.lanes |= i, i = kh(i), Yh(i, e, a, l), _s(a, i), !1;
          break;
        case 22:
          if (a.memoizedState !== null) return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Ys = Error(s(461)), St = !1;
  function Ot(e, t, a, l) {
    t.child = e === null ? Fm(t, null, a, l) : wr(t, e.child, a, l);
  }
  function Gh(e, t, a, l, i) {
    a = a.render;
    var c = t.ref;
    if ("ref" in l) {
      var v = {};
      for (var y in l) y !== "ref" && (v[y] = l[y]);
    } else v = l;
    return Ar(t), l = Ts(e, t, a, v, c, i), y = Ns(), e !== null && !St ? (Cs(e, t, i), _a(e, t, i)) : (xe && y && Li(t), t.flags |= 1, Ot(e, t, l, i), t.child);
  }
  function Xh(e, t, a, l, i) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !ls(c) && c.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = c, Qh(e, t, c, l, i)) : (e = Hi(a.type, null, l, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Ps(e, i)) {
      var v = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : bu, a(v, l) && e.ref === t.ref) return _a(e, t, i);
    }
    return t.flags |= 1, e = va(c, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qh(e, t, a, l, i) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (bu(c, l) && e.ref === t.ref) if (St = !1, t.pendingProps = l = c, Ps(e, i)) (e.flags & 131072) !== 0 && (St = !0);
      else return t.lanes = e.lanes, _a(e, t, i);
    }
    return Gs(e, t, a, l, i);
  }
  function Fh(e, t, a, l) {
    var i = l.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, i = 0; l !== null; ) i = i | l.lanes | l.childLanes, l = l.sibling;
          l = i & ~c;
        } else l = 0, t.child = null;
        return Kh(e, t, c, a, l);
      }
      if ((a & 536870912) !== 0) t.memoizedState = {
        baseLanes: 0,
        cachePool: null
      }, e !== null && Xi(t, c !== null ? c.cachePool : null), c !== null ? Im(t, c) : Ss(), Pm(t);
      else return l = t.lanes = 536870912, Kh(e, t, c !== null ? c.baseLanes | a : a, a, l);
    } else c !== null ? (Xi(t, c.cachePool), Im(t, c), Ya(), t.memoizedState = null) : (e !== null && Xi(t, null), Ss(), Ya());
    return Ot(e, t, i, a), t.child;
  }
  function Uu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Kh(e, t, a, l, i) {
    var c = hs();
    return c = c === null ? null : {
      parent: _t._currentValue,
      pool: c
    }, t.memoizedState = {
      baseLanes: a,
      cachePool: c
    }, e !== null && Xi(t, null), Ss(), Pm(t), e !== null && zr(e, t, l, !0), t.childLanes = i, null;
  }
  function co(e, t) {
    return t = so({
      mode: t.mode,
      children: t.children
    }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Jh(e, t, a) {
    return wr(t, e.child, null, a), e = co(t, t.pendingProps), e.flags |= 2, cn(t), t.memoizedState = null, e;
  }
  function _1(e, t, a) {
    var l = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (xe) {
        if (l.mode === "hidden") return e = co(t, l), t.lanes = 536870912, e.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, Uu(null, e);
        if (Os(t), (e = et) ? (e = Oy(e, zn), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ja !== null ? {
            id: Xn,
            overflow: Qn
          } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Mm(e), a.return = t, t.child = a, Tt = t, et = null)) : e = null, e === null) throw Va(t);
        return t.lanes = 536870912, null;
      }
      return co(t, l);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var v = c.dehydrated;
      if (Os(t), i) if (t.flags & 256) t.flags &= -257, t = Jh(e, t, a);
      else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
      else throw Error(s(558));
      else if (St || zr(e, t, a, !1), i = (a & e.childLanes) !== 0, St || i) {
        if (qa.current === null) {
          if (l = We, l !== null && (v = Vv(l, a), v !== 0 && v !== c.retryLane)) throw c.retryLane = v, br(e, v), nn(l, e, v), Ys;
          wo();
        }
        t = Jh(e, t, a);
      } else e = c.treeContext, et = Tn(v.nextSibling), Tt = t, xe = !0, Ua = null, zn = !1, e !== null && Vm(t, e), t = co(t, l), t.flags |= 134221824;
      return t;
    }
    return e = va(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function El(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(s(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Gs(e, t, a, l, i) {
    return Ar(t), a = Ts(e, t, a, l, void 0, i), l = Ns(), e !== null && !St ? (Cs(e, t, i), _a(e, t, i)) : (xe && l && Li(t), t.flags |= 1, Ot(e, t, a, i), t.child);
  }
  function Ih(e, t, a, l, i, c) {
    return Ar(t), t.updateQueue = null, a = eh(t, l, a, i), Wm(e), l = Ns(), e !== null && !St ? (Cs(e, t, c), _a(e, t, c)) : (xe && l && Li(t), t.flags |= 1, Ot(e, t, a, c), t.child);
  }
  function Ph(e, t, a, l, i) {
    if (Ar(t), t.stateNode === null) {
      var c = dl, v = a.contextType;
      typeof v == "object" && v !== null && (c = Mt(v)), c = new a(l, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = qs, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = l, c.state = t.memoizedState, c.refs = {}, ps(t), v = a.contextType, c.context = typeof v == "object" && v !== null ? Mt(v) : dl, c.state = t.memoizedState, v = a.getDerivedStateFromProps, typeof v == "function" && (Ls(t, a, v, l), c.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (v = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), v !== c.state && qs.enqueueReplaceState(c, c.state, null), wu(t, l, c, i), Ru(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      c = t.stateNode;
      var y = t.memoizedProps, O = xr(a, y);
      c.props = O;
      var D = c.context, U = a.contextType;
      v = dl, typeof U == "object" && U !== null && (v = Mt(U));
      var $ = a.getDerivedStateFromProps;
      U = typeof $ == "function" || typeof c.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, U || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (y || D !== v) && Bh(t, c, l, v), Ha = !1;
      var R = t.memoizedState;
      c.state = R, wu(t, l, c, i), Ru(), D = t.memoizedState, y || R !== D || Ha ? (typeof $ == "function" && (Ls(t, a, $, l), D = t.memoizedState), (O = Ha || Zh(t, a, O, l, R, D, v)) ? (U || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = D), c.props = l, c.state = D, c.context = v, l = O) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      c = t.stateNode, gs(e, t), v = t.memoizedProps, U = xr(a, v), c.props = U, $ = t.pendingProps, R = c.context, D = a.contextType, O = dl, typeof D == "object" && D !== null && (O = Mt(D)), y = a.getDerivedStateFromProps, (D = typeof y == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (v !== $ || R !== O) && Bh(t, c, l, O), Ha = !1, R = t.memoizedState, c.state = R, wu(t, l, c, i), Ru();
      var M = t.memoizedState;
      v !== $ || R !== M || Ha || e !== null && e.dependencies !== null && Yi(e.dependencies) ? (typeof y == "function" && (Ls(t, a, y, l), M = t.memoizedState), (U = Ha || Zh(t, a, U, l, R, M, O) || e !== null && e.dependencies !== null && Yi(e.dependencies)) ? (D || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(l, M, O), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(l, M, O)), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || v === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = M), c.props = l, c.state = M, c.context = O, l = U) : (typeof c.componentDidUpdate != "function" || v === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return c = l, El(e, t), l = (t.flags & 128) !== 0, c || l ? (c = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && l ? (t.child = wr(t, e.child, null, i), t.child = wr(t, null, a, i)) : Ot(e, t, a, i), t.memoizedState = c.state, e = t.child) : e = _a(e, t, i), e;
  }
  function Wh(e, t, a, l) {
    return Er(), t.flags |= 256, Ot(e, t, a, l), t.child;
  }
  var Xs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Qs(e) {
    return {
      baseLanes: e,
      cachePool: qm()
    };
  }
  function Fs(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= dn), e;
  }
  function e0(e, t, a) {
    var l = t.pendingProps, i = !1, c = (t.flags & 128) !== 0, v;
    if ((v = c) || (v = e !== null && e.memoizedState === null ? !1 : (Ut.current & 2) !== 0), v && (i = !0, t.flags &= -129), v = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (xe) {
        if (i ? ka(t) : Ya(), (e = et) ? (e = Oy(e, zn), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ja !== null ? {
            id: Xn,
            overflow: Qn
          } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Mm(e), a.return = t, t.child = a, Tt = t, et = null)) : e = null, e === null) throw Va(t);
        return Ff(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = l.children, l = l.fallback, i ? (Ya(), i = t.mode, c = so({
        mode: "hidden",
        children: c
      }, i), l = Sr(l, i, a, null), c.return = t, l.return = t, c.sibling = l, t.child = c, l = t.child, l.memoizedState = Qs(a), l.childLanes = Fs(e, v, a), t.memoizedState = Xs, Uu(null, l)) : (ka(t), Ks(t, c));
    }
    var y = e.memoizedState;
    if (y !== null) {
      var O = y.dehydrated;
      if (O !== null) return b1(e, t, c, v, l, O, y, a);
    }
    return i ? (Ya(), i = l.fallback, c = t.mode, y = e.child, O = y.sibling, l = va(y, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = y.subtreeFlags & 1206910976, O !== null ? i = va(O, i) : (i = Sr(i, c, a, null), i.flags |= 2), i.return = t, l.return = t, l.sibling = i, t.child = l, Uu(null, l), l = t.child, i = e.child.memoizedState, i === null ? i = Qs(a) : (c = i.cachePool, c !== null ? (y = _t._currentValue, c = c.parent !== y ? {
      parent: y,
      pool: y
    } : c) : c = qm(), i = {
      baseLanes: i.baseLanes | a,
      cachePool: c
    }), l.memoizedState = i, l.childLanes = Fs(e, v, a), t.memoizedState = Xs, Uu(e.child, l)) : (ka(t), a = e.child, e = a.sibling, a = va(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (v = t.deletions, v === null ? (t.deletions = [e], t.flags |= 16) : v.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Ks(e, t) {
    return t = so({
      mode: "visible",
      children: t
    }, e.mode), t.return = e, e.child = t;
  }
  function so(e, t) {
    return e = Pt(22, e, null, t), e.lanes = 0, e;
  }
  function fo(e, t, a) {
    return wr(t, e.child, null, a), e = Ks(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function b1(e, t, a, l, i, c, v, y) {
    if (a)
      return t.flags & 256 ? (ka(t), t.flags &= -257, fo(e, t, y)) : t.memoizedState !== null ? (Ya(), t.child = e.child, t.flags |= 128, null) : (Ya(), c = i.fallback, v = t.mode, i = so({
        mode: "visible",
        children: i.children
      }, v), c = Sr(c, v, y, null), c.flags |= 2, i.return = t, c.return = t, i.sibling = c, t.child = i, wr(t, e.child, null, y), i = t.child, i.memoizedState = Qs(y), i.childLanes = Fs(e, l, y), t.memoizedState = Xs, Uu(null, i));
    if (ka(t), Ff(c)) {
      if (l = c.nextSibling && c.nextSibling.dataset, l) var O = l.dgst;
      return l = O, l !== "" && (i = Error(s(419)), i.stack = "", i.digest = l, Ou({
        value: i,
        source: null,
        stack: null
      })), fo(e, t, y);
    }
    if (St || zr(e, t, y, !1), l = (y & e.childLanes) !== 0, St || l) {
      if (qa.current !== null) return fo(e, t, y);
      if (l = We, l !== null && (i = Vv(l, y), i !== 0 && i !== v.retryLane)) throw v.retryLane = i, br(e, i), nn(l, e, i), Ys;
      return Qf(c) || wo(), fo(e, t, y);
    }
    return Qf(c) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, et = Tn(c.nextSibling), Tt = t, xe = !0, Ua = null, zn = !1, e !== null && Vm(t, e), t = Ks(t, i.children), t.flags |= 134221824, t);
  }
  function t0(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), ki(e.return, t, a);
  }
  function n0(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Pi(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function vo(e, t, a, l, i, c) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: i,
      treeForkCount: c
    } : (v.isBackwards = t, v.rendering = null, v.renderingStartTime = 0, v.last = l, v.tail = a, v.tailMode = i, v.treeForkCount = c);
  }
  function Js(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function Is(e, t, a) {
    var l = t.pendingProps, i = l.revealOrder, c = l.tail;
    l = l.children;
    var v = Ut.current;
    if (t.flags & 128) return Du(t, v), null;
    var y = (v & 2) !== 0;
    if (y ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, Du(t, v), i === "backwards" && e !== null ? (Js(e), Ot(e, t, l, a), Js(e)) : Ot(e, t, l, a), l = xe ? Eu : 0, !y && e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && t0(e, a, t);
      else if (e.tag === 19) t0(e, a, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    switch (i) {
      case "backwards":
        a = n0(t.child), a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null, Js(t)), vo(t, !0, i, null, c, l);
        break;
      case "unstable_legacy-backwards":
        for (a = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Pi(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        vo(t, !0, a, null, c, l);
        break;
      case "together":
        vo(t, !1, null, null, void 0, l);
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = n0(t.child), a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null), vo(t, !1, i, a, c, l);
    }
    return t.child;
  }
  function a0(e, t, a) {
    var l = t.pendingProps;
    return Za(t, t.type, l.value), Ot(e, t, l.children, a), t.child;
  }
  function _a(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Fa |= t.lanes, (a & t.childLanes) === 0) if (e !== null) {
      if (zr(e, t, a, !1), (a & t.childLanes) === 0) return null;
    } else return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, a = va(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; ) e = e.sibling, a = a.sibling = va(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Ps(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Yi(e)));
  }
  function S1(e, t, a) {
    switch (t.tag) {
      case 3:
        Fr(t, t.stateNode.containerInfo), Za(t, _t, e.memoizedState.cache), Er();
        break;
      case 27:
      case 5:
        Da(t);
        break;
      case 4:
        Fr(t, t.stateNode.containerInfo);
        break;
      case 10:
        Za(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return t.flags |= 128, Os(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null) return ka(t), t.flags |= 128, null;
          l = zr(e, t, a, !1);
          var i = t.child.childLanes;
          return l || (a & i) !== 0 ? e0(e, t, a) : (ka(t), e = _a(e, t, a), e !== null ? e.sibling : null);
        }
        ka(t);
        break;
      case 19:
        if (t.flags & 128) return Is(e, t, a);
        if (i = (e.flags & 128) !== 0, l = (a & t.childLanes) !== 0, l || (zr(e, t, a, !1), l = (a & t.childLanes) !== 0), i) {
          if (l) return Is(e, t, a);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Du(t, Ut.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Fh(e, t, a, t.pendingProps);
      case 24:
        Za(t, _t, e.memoizedState.cache);
    }
    return _a(e, t, a);
  }
  function r0(e, t, a) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps) St = !0;
    else {
      if (!Ps(e, a) && (t.flags & 128) === 0) return St = !1, S1(e, t, a);
      St = (e.flags & 131072) !== 0;
    }
    else St = !1, xe && (t.flags & 1048576) !== 0 && Um(t, Eu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Cr(t.elementType), t.type = e, typeof e == "function") ls(e) ? (l = xr(e, l), t.tag = 1, t = Ph(null, t, e, l, a)) : (t.tag = 0, t = Gs(null, t, e, l, a));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === me) {
                t.tag = 11, t = Gh(null, t, e, l, a);
                break e;
              } else if (i === ke) {
                t.tag = 14, t = Xh(null, t, e, l, a);
                break e;
              } else if (i === Y) {
                t.tag = 10, t.type = e, t = a0(null, t, a);
                break e;
              }
            }
            throw t = De(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return Gs(e, t, t.type, t.pendingProps, a);
      case 1:
        return l = t.type, i = xr(l, t.pendingProps), Ph(e, t, l, i, a);
      case 3:
        e: {
          if (Fr(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
          l = t.pendingProps;
          var c = t.memoizedState;
          i = c.element, gs(e, t), wu(t, l, null, a);
          var v = t.memoizedState;
          if (l = v.cache, Za(t, _t, l), l !== c.cache && ds(t, [_t], a, !0), Ru(), l = v.element, c.isDehydrated) if (c = {
            element: l,
            isDehydrated: !1,
            cache: v.cache
          }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            t = Wh(e, t, l, a);
            break e;
          } else if (l !== i) {
            i = Sn(Error(s(424)), t), Ou(i), t = Wh(e, t, l, a);
            break e;
          } else
            for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, et = Tn(e.firstChild), Tt = t, xe = !0, Ua = null, zn = !0, a = Fm(t, null, l, a), t.child = a; a; ) a.flags = a.flags & -3 | 134221824, a = a.sibling;
          else {
            if (Er(), l === i) {
              t = _a(e, t, a);
              break e;
            }
            Ot(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return El(e, t), e === null ? (a = wy(t.type, null, t.pendingProps, null)) ? t.memoizedState = a : xe || (t.stateNode = oy(t.type, t.pendingProps, Jt.current, t)) : t.memoizedState = wy(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
      case 27:
        return Da(t), e === null && xe && (l = t.stateNode = Ty(t.type, t.pendingProps, Jt.current), Tt = t, zn = !0, i = et, Pa(t.type) ? (Kf = i, et = Tn(l.firstChild)) : et = i), Ot(e, t, t.pendingProps.children, a), El(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && xe && ((i = l = et) && (l = vS(l, t.type, t.pendingProps, zn), l !== null ? (t.stateNode = l, Tt = t, et = Tn(l.firstChild), zn = !1, i = !0) : i = !1), i || Va(t)), Da(t), i = t.type, c = t.pendingProps, v = e !== null ? e.memoizedProps : null, l = c.children, $f(i, c) ? l = null : v !== null && $f(i, v) && (t.flags |= 32), t.memoizedState !== null && (i = Ts(e, t, s1, null, null, a), $l._currentValue = i), El(e, t), Ot(e, t, l, a), t.child;
      case 6:
        return e === null && xe && ((e = a = et) && (a = mS(a, t.pendingProps, zn), a !== null ? (t.stateNode = a, Tt = t, et = null, e = !0) : e = !1), e || Va(t)), null;
      case 13:
        return e0(e, t, a);
      case 4:
        return Fr(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = wr(t, null, l, a) : Ot(e, t, l, a), t.child;
      case 11:
        return Gh(e, t, t.type, t.pendingProps, a);
      case 7:
        return l = t.pendingProps, El(e, t), Ot(e, t, l, a), t.child;
      case 8:
        return Ot(e, t, t.pendingProps.children, a), t.child;
      case 12:
        return Ot(e, t, t.pendingProps.children, a), t.child;
      case 10:
        return a0(e, t, a);
      case 9:
        return i = t.type._context, l = t.pendingProps.children, Ar(t), i = Mt(i), l = l(i), t.flags |= 1, Ot(e, t, l, a), t.child;
      case 14:
        return Xh(e, t, t.type, t.pendingProps, a);
      case 15:
        return Qh(e, t, t.type, t.pendingProps, a);
      case 19:
        return Is(e, t, a);
      case 31:
        return _1(e, t, a);
      case 22:
        return Fh(e, t, a, t.pendingProps);
      case 24:
        return Ar(t), l = Mt(_t), e === null ? (i = hs(), i === null && (i = We, c = vs(), i.pooledCache = c, c.refCount++, c !== null && (i.pooledCacheLanes |= a), i = c), t.memoizedState = {
          parent: l,
          cache: i
        }, ps(t), Za(t, _t, i)) : ((e.lanes & a) !== 0 && (gs(e, t), wu(t, null, null, a), Ru()), i = e.memoizedState, c = t.memoizedState, i.parent !== l ? (i = {
          parent: l,
          cache: l
        }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Za(t, _t, l)) : (l = c.cache, Za(t, _t, l), l !== i.cache && ds(t, [_t], a, !0))), Ot(e, t, t.pendingProps.children, a), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : xe && Li(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : El(e, t), Ot(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ba(e) {
    e.flags |= 4;
  }
  function Ws(e, t, a, l, i) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = a === null ? jy(t, l) : jy(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), c) {
      if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
      else if (H0()) e.flags |= 8192;
      else throw Rr = Fi, ys;
    } else e.flags &= -16777217;
  }
  function l0(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) e.flags &= -16777217;
    else if (e.flags |= 16777216, !Uy(t)) if (H0()) e.flags |= 8192;
    else throw Rr = Fi, ys;
  }
  function mo(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Oi() : 536870912, e.lanes |= t, Nl |= t);
  }
  function Vu(e, t) {
    if (!xe) switch (e.tailMode) {
      case "visible":
        break;
      case "collapsed":
        for (var a = e.tail, l = null; a !== null; ) a.alternate !== null && (l = a), a = a.sibling;
        l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
        break;
      default:
        for (t = e.tail, a = null; t !== null; ) t.alternate !== null && (a = t), t = t.sibling;
        a === null ? e.tail = null : a.sibling = null;
    }
  }
  function tt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t) for (var i = e.child; i !== null; ) a |= i.lanes | i.childLanes, l |= i.subtreeFlags & 1206910976, l |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) a |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function E1(e, t, a) {
    var l = t.pendingProps;
    switch (os(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return tt(t), null;
      case 1:
        return tt(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ya(_t), ua(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (hl(t) ? ba(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ss())), tt(t), null;
      case 26:
        var i = t.type, c = t.memoizedState;
        return e === null ? (ba(t), c !== null ? (tt(t), l0(t, c)) : (tt(t), Ws(t, i, null, l, a))) : c ? c !== e.memoizedState ? (ba(t), tt(t), l0(t, c)) : (tt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ba(t), tt(t), Ws(t, i, e, l, a)), null;
      case 27:
        if (ia(t), a = Jt.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(s(166));
            return tt(t), t.subtreeFlags &= -33554433, null;
          }
          e = ln.current, hl(t) ? Zm(t, e) : (e = Ty(i, l, a), t.stateNode = e, ba(t));
        }
        return tt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ia(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(s(166));
            return tt(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = ln.current, hl(t)) Zm(t, c);
          else {
            var v = Qu(Jt.current);
            switch (c) {
              case 1:
                c = v.createElementNS("http://www.w3.org/2000/svg", i);
                break;
              case 2:
                c = v.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                break;
              default:
                switch (i) {
                  case "svg":
                    c = v.createElementNS("http://www.w3.org/2000/svg", i);
                    break;
                  case "math":
                    c = v.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                    break;
                  case "script":
                    c = v.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(c.firstChild);
                    break;
                  case "select":
                    c = typeof l.is == "string" ? v.createElement("select", { is: l.is }) : v.createElement("select"), l.multiple ? c.multiple = !0 : l.size && (c.size = l.size);
                    break;
                  default:
                    c = typeof l.is == "string" ? v.createElement(i, { is: l.is }) : v.createElement(i);
                }
            }
            c[xt] = t, c[It] = l;
            e: for (v = t.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6) c.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                v.child.return = v, v = v.child;
                continue;
              }
              if (v === t) break e;
              for (; v.sibling === null; ) {
                if (v.return === null || v.return === t) break e;
                v = v.return;
              }
              v.sibling.return = v.return, v = v.sibling;
            }
            t.stateNode = c;
            e: switch (Zt(c, i, l), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && ba(t);
          }
        }
        return tt(t), t.subtreeFlags &= -33554433, Ws(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a), null;
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== l && ba(t);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(s(166));
          if (e = Jt.current, hl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, i = Tt, i !== null) switch (i.tag) {
              case 27:
              case 5:
                l = i.memoizedProps;
            }
            e[xt] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || ry(e.nodeValue, a)), e || Va(t, !0);
          } else e = Qu(e).createTextNode(l), e[xt] = t, t.stateNode = e;
        }
        return tt(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = hl(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[xt] = t;
            } else Er(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            tt(t), e = !1;
          } else a = ss(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (cn(t), t) : (cn(t), null);
          if ((t.flags & 128) !== 0) throw Error(s(558));
        }
        return tt(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = hl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[xt] = t;
            } else Er(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            tt(t), i = !1;
          } else i = ss(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (cn(t), t) : (cn(t), null);
        }
        return cn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), c = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (c = l.memoizedState.cachePool.pool), c !== i && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), mo(t, t.updateQueue), tt(t), null);
      case 4:
        return ua(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, tt(t), null;
      case 10:
        return ya(t.type), tt(t), null;
      case 19:
        if (zs(t), l = t.memoizedState, l === null) return tt(t), null;
        if (i = (t.flags & 128) !== 0, c = l.rendering, c === null) if (i) Vu(l, !1);
        else {
          if (st !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (c = Pi(e), c !== null) {
              for (t.flags |= 128, Vu(l, !1), e = c.updateQueue, t.updateQueue = e, mo(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; ) xm(a, e), a = a.sibling;
              return Du(t, Ut.current & 1 | 2), xe && ma(t, l.treeForkCount), t.child;
            }
            e = e.sibling;
          }
          l.tail !== null && qt() > To && (t.flags |= 128, i = !0, Vu(l, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Pi(c), e !== null) {
            if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, mo(t, e), Vu(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !c.alternate && !xe) return tt(t), null;
          } else 2 * qt() - l.renderingStartTime > To && a !== 536870912 && (t.flags |= 128, i = !0, Vu(l, !1), t.lanes = 4194304);
          l.isBackwards ? (c.sibling = t.child, t.child = c) : (e = l.last, e !== null ? e.sibling = c : t.child = c, l.last = c);
        }
        if (l.tail !== null) {
          e = l.tail;
          e: {
            for (a = e; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = qt(), e.sibling = null, c = Ut.current, c = i ? c & 1 | 2 : c & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || xe ? Du(t, c) : (a = c, Ie(jt, t), Ie(Ut, a), $t === null && ($t = t)), xe && ma(t, l.treeForkCount), e;
        }
        return tt(t), null;
      case 22:
      case 23:
        return cn(t), Es(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (tt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : tt(t), a = t.updateQueue, a !== null && mo(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && rt(Nr), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ya(_t), tt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, tt(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function O1(e, t) {
    switch (os(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ya(_t), ua(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ia(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (cn(t), t.alternate === null) throw Error(s(340));
          Er();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (cn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Er();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return zs(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ua(), null;
      case 10:
        return ya(t.type), null;
      case 22:
      case 23:
        return cn(t), Es(), e !== null && rt(Nr), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ya(_t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function u0(e, t) {
    switch (os(t), t.tag) {
      case 3:
        ya(_t), ua();
        break;
      case 26:
      case 27:
      case 5:
        ia(t);
        break;
      case 4:
        ua();
        break;
      case 31:
        t.memoizedState !== null && cn(t);
        break;
      case 13:
        cn(t);
        break;
      case 19:
        zs(t);
        break;
      case 10:
        ya(t.type);
        break;
      case 22:
      case 23:
        cn(t), Es(), e !== null && rt(Nr);
        break;
      case 24:
        ya(_t);
    }
  }
  function Zu(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var c = a.create, v = a.inst;
            l = c(), v.destroy = l;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (y) {
      Fe(t, t.return, y);
    }
  }
  function Ga(e, t, a) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var c = i.next;
        l = c;
        do {
          if ((l.tag & e) === e) {
            var v = l.inst, y = v.destroy;
            if (y !== void 0) {
              v.destroy = void 0, i = t;
              var O = a, D = y;
              try {
                D();
              } catch (U) {
                Fe(i, O, U);
              }
            }
          }
          l = l.next;
        } while (l !== c);
      }
    } catch (U) {
      Fe(t, t.return, U);
    }
  }
  function i0(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Jm(t, a);
      } catch (l) {
        Fe(e, e.return, l);
      }
    }
  }
  function o0(e, t, a) {
    a.props = xr(e.type, e.memoizedProps), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Fe(e, t, l);
    }
  }
  function Fn(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var i = e.stateNode, c = fa(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== c) && (i.ref = yy(c)), l = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new mn(e);
              _(e.child, !1, fS, v, void 0, void 0), e.stateNode = v;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (y) {
      Fe(e, t, y);
    }
  }
  function Vt(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null) if (typeof l == "function") try {
      l();
    } catch (i) {
      Fe(e, t, i);
    } finally {
      e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
    }
    else if (typeof a == "function") try {
      a(null);
    } catch (i) {
      Fe(e, t, i);
    }
    else a.current = null;
  }
  function ho(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var a = 0; a < t.length; a++) Ey(e.stateNode, t[a]);
  }
  function c0(e) {
    for (var t = e.return; t !== null && (tf(t) && Ey(e.stateNode, t.stateNode), !ef(t)); )
      t = t.return;
  }
  function Bu(e) {
    for (var t = e.return; t !== null && (tf(t) && dS(e.stateNode, t.stateNode), !ef(t)); )
      t = t.return;
  }
  function ef(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function tf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function nf(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (i) {
      Fe(e, e.return, i);
    }
  }
  function af(e, t, a) {
    try {
      var l = e.stateNode;
      Q1(l, e.type, a, t), l[It] = t;
    } catch (i) {
      Fe(e, e.return, i);
    }
  }
  function s0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Pa(e.type) || e.tag === 4;
  }
  function rf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || s0(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Pa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function lf(e, t, a, l) {
    var i = e.tag;
    if (i === 5 || i === 6) i = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(i, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(i), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Gn)), ho(e, l), qe = !0;
    else if (i !== 4 && (i === 27 && (ho(e, l), l = null, Pa(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null)) for (lf(e, t, a, l), e = e.sibling; e !== null; ) lf(e, t, a, l), e = e.sibling;
  }
  function yo(e, t, a, l) {
    var i = e.tag;
    if (i === 5 || i === 6) i = e.stateNode, t ? a.insertBefore(i, t) : a.appendChild(i), ho(e, l), qe = !0;
    else if (i !== 4 && (i === 27 && (ho(e, l), l = null, Pa(e.type) && (a = e.stateNode)), e = e.child, e !== null)) for (yo(e, t, a, l), e = e.sibling; e !== null; ) yo(e, t, a, l), e = e.sibling;
  }
  function f0(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, i = t.attributes; i.length; ) t.removeAttributeNode(i[0]);
      Zt(t, l, a), t[xt] = e, t[It] = a;
    } catch (c) {
      Fe(e, e.return, c);
    }
  }
  var po = !1, sn = null;
  function d0(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (po = !0);
  }
  var Kn = null;
  function v0() {
    var e = Kn;
    return Kn = null, e;
  }
  var Wt = 0;
  function Ol(e, t, a, l, i) {
    return Wt = 0, m0(e.child, t, a, l, i);
  }
  function m0(e, t, a, l, i) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (l !== null) {
          var y = kf(v);
          l.push(y), y.view && (c = !0);
        } else c || kf(v).view && (c = !0);
        po = !0, vy(v, Wt === 0 ? t : t + "_" + Wt, a), Wt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || m0(e.child, t, a, l, i) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Jn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? my(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Jn(e.child, t)), e = e.sibling;
  }
  function go(e) {
    if ((e.subtreeFlags & 18874368) !== 0) for (e = e.child; e !== null; ) {
      if ((e.tag !== 22 || e.memoizedState === null) && (go(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
        var t = e.memoizedProps;
        if (t.name == null || t.name === "auto") throw Error(s(544));
        var a = t.name;
        t = da(t.default, t.share), t !== "none" && (Ol(e, a, t, null, !1) || Jn(e.child, !1));
      }
      e = e.sibling;
    }
  }
  function uf(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, i = fa(l, a), c = da(l.default, a.paired ? l.share : l.enter);
      c !== "none" ? Ol(e, i, c, null, !1) ? (go(e), a.paired || t || Dl(e, l.onEnter)) : Jn(e.child, !1) : go(e);
    } else if ((e.subtreeFlags & 33554432) !== 0) for (e = e.child; e !== null; ) uf(e, t), e = e.sibling;
    else go(e);
  }
  function of(e) {
    if (sn !== null && sn.size !== 0) {
      var t = sn;
      if ((e.subtreeFlags & 18874368) !== 0) for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var a = e.memoizedProps, l = a.name;
            if (l != null && l !== "auto") {
              var i = t.get(l);
              if (i !== void 0) {
                var c = da(a.default, a.share);
                if (c !== "none" && (Ol(e, l, c, null, !1) ? (c = e.stateNode, i.paired = c, c.paired = i, Dl(e, a.onShare)) : Jn(e.child, !1)), t.delete(l), t.size === 0) break;
              }
            }
          }
          of(e);
        }
        e = e.sibling;
      }
    }
  }
  function cf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = fa(t, e.stateNode), l = sn !== null ? sn.get(a) : void 0, i = da(t.default, l !== void 0 ? t.share : t.exit);
      i !== "none" && (Ol(e, a, i, null, !1) ? l !== void 0 ? (i = e.stateNode, l.paired = i, i.paired = l, sn.delete(a), Dl(e, t.onShare)) : Dl(e, t.onExit) : Jn(e.child, !1)), sn !== null && of(e);
    } else if ((e.subtreeFlags & 33554432) !== 0) for (e = e.child; e !== null; ) cf(e), e = e.sibling;
    else sn !== null && of(e);
  }
  function h0(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = fa(t, e.stateNode);
        t = da(t.default, t.update), e.flags &= -5, t !== "none" && Ol(e, a, t, e.memoizedState = [], !1);
      } else (e.subtreeFlags & 33554432) !== 0 && h0(e);
      e = e.sibling;
    }
  }
  function sf(e) {
    if ((e.subtreeFlags & 18874368) !== 0) for (e = e.child; e !== null; ) {
      if (e.tag !== 22 || e.memoizedState === null) {
        if (e.tag === 30 && (e.flags & 18874368) !== 0) {
          var t = e.stateNode;
          t.paired !== null && (t.paired = null, Jn(e.child, !1));
        }
        sf(e);
      }
      e = e.sibling;
    }
  }
  function _o(e) {
    if (e.tag === 30) e.stateNode.paired = null, Jn(e.child, !1), sf(e);
    else if ((e.subtreeFlags & 33554432) !== 0) for (e = e.child; e !== null; ) _o(e), e = e.sibling;
    else sf(e);
  }
  function y0(e) {
    for (e = e.child; e !== null; ) e.tag === 30 ? Jn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && y0(e), e = e.sibling;
  }
  function ff(e, t, a, l, i, c, v) {
    for (var y = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (c !== null && Wt < c.length) {
          var D = c[Wt], U = kf(O);
          (D.view || U.view) && (y = !0);
          var $;
          if ($ = (e.flags & 4) === 0) if (U.clip) $ = !0;
          else {
            $ = D.rect;
            var R = U.rect;
            $ = $.y !== R.y || $.x !== R.x || $.height !== R.height || $.width !== R.width;
          }
          $ && (e.flags |= 4), U.abs ? U = !D.abs : (D = D.rect, U = U.rect, U = D.height !== U.height || D.width !== U.width), U && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && vy(O, Wt === 0 ? a : a + "_" + Wt, i), y && (e.flags & 4) !== 0 || (Kn === null && (Kn = []), Kn.push(O, Wt === 0 ? l : l + "_" + Wt, t.memoizedProps)), Wt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && v ? e.flags |= t.flags & 32 : ff(e, t.child, a, l, i, c, v) && (y = !0));
      t = t.sibling;
    }
    return y;
  }
  function p0(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, i = fa(a, l), c = da(a.default, a.update);
        if (t) {
          l = l.clones;
          var v = l === null ? null : l.map(W1);
        } else v = e.memoizedState, e.memoizedState = null;
        l = e;
        var y = e.child;
        Wt = 0, i = ff(l, y, i, i, c, v, !1), (e.flags & 4) !== 0 && i && (t || Dl(e, a.onUpdate));
      } else (e.subtreeFlags & 33554432) !== 0 && p0(e, t);
      e = e.sibling;
    }
  }
  var Nt = !1, Ge = !1, In = !1, df = !1, g0 = typeof WeakSet == "function" ? WeakSet : Set, Ct = null, Pn = !1, Hu = !1, bo = !1, vf = !1;
  function z1(e, t, a) {
    if (e = e.containerInfo, Bf = Ll, e = Em(e), Pc(e)) {
      if ("selectionStart" in e) var l = {
        start: e.selectionStart,
        end: e.selectionEnd
      };
      else e: {
        l = (l = e.ownerDocument) && l.defaultView || window;
        var i = l.getSelection && l.getSelection();
        if (i && i.rangeCount !== 0) {
          l = i.anchorNode;
          var c = i.anchorOffset, v = i.focusNode;
          i = i.focusOffset;
          try {
            l.nodeType, v.nodeType;
          } catch {
            l = null;
            break e;
          }
          var y = 0, O = -1, D = -1, U = 0, $ = 0, R = e, M = null;
          t: for (; ; ) {
            for (var ae; R !== l || c !== 0 && R.nodeType !== 3 || (O = y + c), R !== v || i !== 0 && R.nodeType !== 3 || (D = y + i), R.nodeType === 3 && (y += R.nodeValue.length), (ae = R.firstChild) !== null; )
              M = R, R = ae;
            for (; ; ) {
              if (R === e) break t;
              if (M === l && ++U === c && (O = y), M === v && ++$ === i && (D = y), (ae = R.nextSibling) !== null) break;
              R = M, M = R.parentNode;
            }
            R = ae;
          }
          l = O === -1 || D === -1 ? null : {
            start: O,
            end: D
          };
        } else l = null;
      }
      l = l || {
        start: 0,
        end: 0
      };
    } else l = null;
    for (Hf = {
      focusedElem: e,
      selectionRange: l
    }, Ll = !1, a = (a & 335544064) === a, Ct = t, t = a ? 9270 : 1024; Ct !== null; ) {
      if (e = Ct, a && (l = e.deletions, l !== null)) for (c = 0; c < l.length; c++) a && cf(l[c]);
      if (e.alternate === null && (e.flags & 2) !== 0) a && d0(e), So(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && cf(l), So(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && d0(e), So(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Ct = l) : (a && h0(e), So(a));
      }
    }
    sn = null;
  }
  function So(e) {
    for (; Ct !== null; ) {
      var t = Ct, a = e, l = t.alternate, i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && l !== null) {
            a = void 0, i = l.memoizedProps, l = l.memoizedState;
            var c = t.stateNode;
            try {
              var v = xr(t.type, i);
              a = c.getSnapshotBeforeUpdate(v, l), c.__reactInternalSnapshotBeforeUpdate = a;
            } catch (y) {
              Fe(t, t.return, y);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9) Xf(l);
            else if (a === 1) switch (l.nodeName) {
              case "HEAD":
              case "HTML":
              case "BODY":
                Xf(l);
                break;
              default:
                l.textContent = "";
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && l !== null && (a = fa(l.memoizedProps, l.stateNode), i = t.memoizedProps, i = da(i.default, i.update), i !== "none" && Ol(l, a, i, l.memoizedState = [], !0));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(s(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, Ct = l;
        break;
      }
      Ct = t.return;
    }
  }
  function _0(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Wn(e, a), l & 4 && Zu(5, a);
        break;
      case 1:
        if (Wn(e, a), l & 4) if (e = a.stateNode, t === null) try {
          e.componentDidMount();
        } catch (v) {
          Fe(a, a.return, v);
        }
        else {
          var i = xr(a.type, t.memoizedProps);
          t = t.memoizedState;
          try {
            e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
          } catch (v) {
            Fe(a, a.return, v);
          }
        }
        l & 64 && i0(a), l & 512 && Fn(a, a.return);
        break;
      case 3:
        if (Wn(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null) switch (a.child.tag) {
            case 27:
            case 5:
              t = a.child.stateNode;
              break;
            case 1:
              t = a.child.stateNode;
          }
          try {
            Jm(e, t);
          } catch (v) {
            Fe(a, a.return, v);
          }
        }
        break;
      case 27:
        t === null && l & 4 && f0(a);
      case 26:
      case 5:
        Wn(e, a), t === null && l & 4 && nf(a), l & 512 && Fn(a, a.return);
        break;
      case 12:
        Wn(e, a);
        break;
      case 31:
        Wn(e, a), l & 4 && O0(e, a);
        break;
      case 13:
        Wn(e, a), l & 4 && z0(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = V1.bind(null, a), hS(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Nt, !l) {
          var c = t !== null && t.memoizedState !== null || Ge;
          t = Nt, i = Ge, Nt = l, (Ge = c) && !i ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Bn(e, a, l)) : Wn(e, a), Nt = t, Ge = i;
        }
        break;
      case 30:
        Wn(e, a), l & 512 && Fn(a, a.return);
        break;
      case 7:
        l & 512 && Fn(a, a.return);
      default:
        Wn(e, a);
    }
  }
  function mf(e, t) {
    for (e = e.child; e !== null; ) b0(e, t), e = e.sibling;
  }
  function b0(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var i = e.stateNode, c = e.memoizedProps.style, v = c != null && c.hasOwnProperty("display") ? c.display : null;
            i.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (O) {
          Fe(e, e.return, O);
        }
        hf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, qe = !0;
        } catch (O) {
          Fe(e, e.return, O);
        }
        break;
      case 18:
        try {
          var y = e.stateNode;
          t ? dy(y, !0) : dy(e.stateNode, !1);
        } catch (O) {
          Fe(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && mf(e, t);
        break;
      default:
        mf(e, t);
    }
  }
  function hf(e, t) {
    if (e.subtreeFlags & 67108864) for (e = e.child; e !== null; ) {
      e: {
        var a = e, l = t;
        switch (a.tag) {
          case 4:
            b0(a, l);
            break e;
          case 22:
            a.memoizedState === null && hf(a, l);
            break e;
          default:
            hf(a, l);
        }
      }
      e = e.sibling;
    }
  }
  function S0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, S0(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ai(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var nt = null, en = !1;
  function Vn(e, t, a) {
    for (a = a.child; a !== null; ) E0(e, t, a), a = a.sibling;
  }
  function E0(e, t, a) {
    if (Q && typeof Q.onCommitFiberUnmount == "function") try {
      Q.onCommitFiberUnmount(Z, a);
    } catch {
    }
    switch (a.tag) {
      case 26:
        Ge || Vt(a, t), Vn(e, t, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Ge && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Ge || Vt(a, t), Bu(a);
        var l = nt, i = en;
        Pa(a.type) && (nt = a.stateNode, en = !1), Vn(e, t, a), Ny(a.stateNode, a.type, a.memoizedProps), nt = l, en = i;
        break;
      case 5:
        Ge || Vt(a, t), Bu(a);
      case 6:
        if (a.tag === 6 && Bu(a), l = nt, i = en, nt = null, Vn(e, t, a), nt = l, en = i, nt !== null) if (en) try {
          (nt.nodeType === 9 ? nt.body : nt.nodeName === "HTML" ? nt.ownerDocument.body : nt).removeChild(a.stateNode), qe = !0;
        } catch (c) {
          Fe(a, t, c);
        }
        else try {
          nt.removeChild(a.stateNode), qe = !0;
        } catch (c) {
          Fe(a, t, c);
        }
        break;
      case 18:
        nt !== null && (en ? (e = nt, fy(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, a.stateNode), ql(e)) : fy(nt, a.stateNode));
        break;
      case 4:
        l = nt, i = en, nt = a.stateNode.containerInfo, en = !0, Vn(e, t, a), nt = l, en = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ga(2, a, t), Ge || Ga(4, a, t), Vn(e, t, a);
        break;
      case 1:
        Ge || (Vt(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && o0(a, t, l)), Vn(e, t, a);
        break;
      case 21:
        Vn(e, t, a);
        break;
      case 22:
        Ge = (l = Ge) || a.memoizedState !== null, Vn(e, t, a), Ge = l;
        break;
      case 30:
        Vt(a, t), Vn(e, t, a);
        break;
      case 7:
        Ge || Vt(a, t), Vn(e, t, a);
        break;
      default:
        Vn(e, t, a);
    }
  }
  function O0(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ql(e);
      } catch (a) {
        Fe(t, t.return, a);
      }
    }
  }
  function z0(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
      ql(e);
    } catch (a) {
      Fe(t, t.return, a);
    }
  }
  function A1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new g0()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new g0()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function Eo(e, t) {
    var a = A1(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var i = Z1.bind(null, e, l);
        l.then(i, i);
      }
    });
  }
  function Gt(e, t, a) {
    var l = t.deletions;
    if (l !== null) for (var i = 0; i < l.length; i++) {
      var c = l[i], v = e, y = t, O = y;
      e: for (; O !== null; ) {
        switch (O.tag) {
          case 27:
            if (Pa(O.type)) {
              nt = O.stateNode, en = !1;
              break e;
            }
            break;
          case 5:
            nt = O.stateNode, en = !1;
            break e;
          case 3:
          case 4:
            nt = O.stateNode.containerInfo, en = !0;
            break e;
        }
        O = O.return;
      }
      if (nt === null) throw Error(s(160));
      E0(v, y, c), nt = null, en = !1, v = c.alternate, v !== null && (v.return = null), c.return = null;
    }
    if (t.subtreeFlags & 13886) for (t = t.child; t !== null; ) A0(t, e, a), t = t.sibling;
  }
  var Zn = null;
  function A0(e, t, a) {
    var l = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null)) for (var c = 0; c < l.length; c++) {
          var v = l[c];
          v.ref.impl = v.nextImpl;
        }
        Gt(t, e, a), Xt(e), i & 4 && (Ga(3, e, e.return), Zu(3, e), Ga(5, e, e.return));
        break;
      case 1:
        Gt(t, e, a), Xt(e), i & 512 && (Ge || l === null || Vt(l, l.return)), i & 64 && Nt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (c = Zn, Gt(t, e, a), Xt(e), i & 512 && (Ge || l === null || Vt(l, l.return)), i & 4) if (i = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null) if (a === null) if (e.stateNode === null) if (Nt) e.stateNode = oy(e.type, e.memoizedProps, t.containerInfo, e);
        else {
          e: {
            t = e.type, a = e.memoizedProps, i = c.ownerDocument || c;
            t: switch (t) {
              case "title":
                l = i.getElementsByTagName("title")[0], (!l || l[fu] || l[xt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = i.createElement(t), i.head.insertBefore(l, i.querySelector("head > title"))), Zt(l, t, a), l[xt] = e, At(l), t = l;
                break e;
              case "link":
                if (c = My("link", "href", i).get(t + (a.href || ""))) {
                  for (v = 0; v < c.length; v++) if (l = c[v], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                    c.splice(v, 1);
                    break t;
                  }
                }
                l = i.createElement(t), Zt(l, t, a), i.head.appendChild(l);
                break;
              case "meta":
                if (c = My("meta", "content", i).get(t + (a.content || ""))) {
                  for (v = 0; v < c.length; v++) if (l = c[v], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                    c.splice(v, 1);
                    break t;
                  }
                }
                l = i.createElement(t), Zt(l, t, a), i.head.appendChild(l);
                break;
              default:
                throw Error(s(468, t));
            }
            l[xt] = e, At(l), t = l;
          }
          e.stateNode = t;
        }
        else Nt || Wf(c, e.type, e.stateNode);
        else e.stateNode = xy(c, a, e.memoizedProps);
        else i !== a ? (i === null ? (t = l.stateNode, t === null || Ge || t.parentNode.removeChild(t)) : i.count--, a === null ? Nt || Wf(c, e.type, e.stateNode) : xy(c, a, e.memoizedProps)) : a === null && e.stateNode !== null && af(e, e.memoizedProps, l.memoizedProps);
        break;
      case 27:
        Gt(t, e, a), Xt(e), i & 512 && (Ge || l === null || Vt(l, l.return)), l !== null && i & 4 && af(e, e.memoizedProps, l.memoizedProps);
        break;
      case 5:
        if (c = In, In = !1, Gt(t, e, a), In = c, Xt(e), i & 512 && (Ge || l === null || Vt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ll(t, ""), qe = !0;
          } catch (U) {
            Fe(e, e.return, U);
          }
        }
        i & 4 && e.stateNode != null && (t = e.memoizedProps, af(e, t, l !== null ? l.memoizedProps : t)), i & 1024 && (df = !0);
        break;
      case 6:
        if (Gt(t, e, a), Xt(e), i & 4) {
          if (e.stateNode === null) throw Error(s(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, qe = !0;
          } catch (U) {
            Fe(e, e.return, U);
          }
        }
        break;
      case 3:
        if (qe = !1, Zo = null, c = Zn, Zn = Fu(t.containerInfo), Gt(t, e, a), Zn = c, Xt(e), i & 4 && l !== null && l.memoizedState.isDehydrated) try {
          ql(t.containerInfo);
        } catch (U) {
          Fe(e, e.return, U);
        }
        df && (df = !1, T0(e)), qe = !1;
        break;
      case 4:
        i = In, In = Nt, l = Xv(), c = Zn, Zn = Fu(e.stateNode.containerInfo), Gt(t, e, a), Xt(e), Zn = c, qe && Hu && (bo = !0), qe = l, In = i;
        break;
      case 12:
        Gt(t, e, a), Xt(e);
        break;
      case 31:
        Gt(t, e, a), Xt(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Eo(e, t)));
        break;
      case 13:
        Gt(t, e, a), Xt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Ao = qt()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Eo(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, v = l !== null && l.memoizedState !== null;
        var y = Nt, O = Ge, D = In;
        Nt = y || c, In = D || c, Ge = O || v, Gt(t, e, a), Ge = O, In = D, Nt = y, Xt(e), i & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || l === null || v || Nt || Ge || (t = v || Ge, a = Nt, l = Ge, Nt = c || Nt, Ge = t, Xa(e, 2), Nt = a, Ge = l), !c && In || mf(e, c)), i & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Eo(e, a))));
        break;
      case 19:
        Gt(t, e, a), Xt(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Eo(e, t)));
        break;
      case 30:
        i & 512 && (Ge || l === null || Vt(l, l.return)), i = Xv(), c = Hu, v = (a & 335544064) === a, y = e.memoizedProps, Hu = v && da(y.default, y.update) !== "none", Gt(t, e, a), Xt(e), v && l !== null && qe && (e.flags |= 4), Hu = c, qe = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Ge || l === null || Vt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Gt(t, e, a), Xt(e);
    }
  }
  function Xt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (s0(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var i = e.return; i !== null; ) {
          if (tf(i)) {
            var c = i.stateNode;
            l === null ? l = [c] : l.push(c);
          }
          if (ef(i)) break;
          i = i.return;
        }
        var v = l;
        if (a == null) throw Error(s(160));
        switch (a.tag) {
          case 27:
            var y = a.stateNode;
            yo(e, rf(e), y, v);
            break;
          case 5:
            var O = a.stateNode;
            a.flags & 32 && (ll(O, ""), a.flags &= -33), yo(e, rf(e), O, v);
            break;
          case 3:
          case 4:
            var D = a.stateNode.containerInfo;
            lf(e, rf(e), D, v);
            break;
          default:
            throw Error(s(161));
        }
      } catch (U) {
        Fe(e, e.return, U);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function T0(e) {
    if (e.subtreeFlags & 1024) for (e = e.child; e !== null; ) {
      var t = e;
      T0(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ll = !0, t.reset(), Ll = !1), e = e.sibling;
    }
  }
  function zl(e, t) {
    if (t.subtreeFlags & 9270) for (t = t.child; t !== null; ) N0(t, e), t = t.sibling;
    else p0(t, !1);
  }
  function N0(e, t) {
    var a = e.alternate;
    if (a === null) uf(e, !1);
    else switch (e.tag) {
      case 3:
        if (vf = Pn = !1, v0(), zl(t, e), !Pn && !bo) {
          if (e = Kn, e !== null) for (var l = 0; l < e.length; l += 3) {
            a = e[l];
            var i = e[l + 1];
            my(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate({
              opacity: [0, 0],
              pointerEvents: ["none", "none"]
            }, {
              duration: 0,
              fill: "forwards",
              pseudoElement: "::view-transition-group(" + i + ")"
            });
          }
          e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
            opacity: [0, 0],
            pointerEvents: ["none", "none"]
          }, {
            duration: 0,
            fill: "forwards",
            pseudoElement: "::view-transition-group(root)"
          }), e.animate({
            width: [0, 0],
            height: [0, 0]
          }, {
            duration: 0,
            fill: "forwards",
            pseudoElement: "::view-transition"
          })), vf = !0;
        }
        Kn = null;
        break;
      case 5:
        zl(t, e);
        break;
      case 4:
        l = Pn, Pn = !1, zl(t, e), Pn && (bo = !0), Pn = l;
        break;
      case 22:
        e.memoizedState === null && (a.memoizedState !== null ? uf(e, !1) : zl(t, e));
        break;
      case 30:
        l = Pn, i = v0(), Pn = !1, zl(t, e), Pn && (e.flags |= 4);
        var c = e.memoizedProps, v = e.stateNode;
        t = fa(c, v), v = fa(a.memoizedProps, v);
        var y = da(c.default, c.update);
        y === "none" ? t = !1 : (c = a.memoizedState, a.memoizedState = null, a = e.child, Wt = 0, t = ff(e, a, t, v, y, c, !0), Wt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Dl(e, e.memoizedProps.onUpdate), Kn = i) : i !== null && (i.push.apply(i, Kn), Kn = i), Pn = (e.flags & 32) !== 0 ? !0 : l;
        break;
      default:
        zl(t, e);
    }
  }
  function Wn(e, t) {
    if (t.subtreeFlags & 8772) for (t = t.child; t !== null; ) _0(e, t.alternate, t), t = t.sibling;
  }
  function Xa(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ga(4, a, a.return), Xa(a, l);
          break;
        case 1:
          Vt(a, a.return);
          var i = a.stateNode;
          typeof i.componentWillUnmount == "function" && o0(a, a.return, i), Xa(a, l);
          break;
        case 27:
          (l & 2) !== 0 && Ny(a.stateNode, a.type, a.memoizedProps);
        case 5:
          Vt(a, a.return), a.tag !== 5 && a.tag !== 27 || Bu(a), Xa(a, l);
          break;
        case 6:
          Bu(a);
          break;
        case 26:
          Vt(a, a.return), i = a.stateNode, a.memoizedState !== null || i === null || Ge || i.parentNode.removeChild(i), Xa(a, l);
          break;
        case 22:
          a.memoizedState === null && Xa(a, l);
          break;
        case 30:
          Vt(a, a.return), Xa(a, l);
          break;
        case 7:
          Vt(a, a.return);
        default:
          Xa(a, l);
      }
      e = e.sibling;
    }
  }
  function Bn(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, i = e, c = t, v = c.flags, y = (a & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Bn(i, c, a), Zu(4, c);
          break;
        case 1:
          if (Bn(i, c, a), l = c, i = l.stateNode, typeof i.componentDidMount == "function") try {
            i.componentDidMount();
          } catch (U) {
            Fe(l, l.return, U);
          }
          if (l = c, i = l.updateQueue, i !== null) {
            var O = l.stateNode;
            try {
              var D = i.shared.hiddenCallbacks;
              if (D !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < D.length; i++) Km(D[i], O);
            } catch (U) {
              Fe(l, l.return, U);
            }
          }
          y && v & 64 && i0(c), Fn(c, c.return);
          break;
        case 27:
          (a & 2) !== 0 && f0(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || c0(c), Bn(i, c, a), y && l === null && v & 4 && nf(c), Fn(c, c.return);
          break;
        case 6:
          c0(c);
          break;
        case 26:
          O = c.stateNode, c.memoizedState !== null || O === null || Nt || Wf(Fu(O.ownerDocument), c.type, O), Bn(i, c, a), y && l === null && v & 4 && nf(c), Fn(c, c.return);
          break;
        case 12:
          Bn(i, c, a);
          break;
        case 31:
          Bn(i, c, a), y && v & 4 && O0(i, c);
          break;
        case 13:
          Bn(i, c, a), y && v & 4 && z0(i, c);
          break;
        case 22:
          c.memoizedState === null && Bn(i, c, a), Fn(c, c.return);
          break;
        case 30:
          Bn(i, c, a), Fn(c, c.return);
          break;
        case 7:
          Fn(c, c.return);
        default:
          Bn(i, c, a);
      }
      t = t.sibling;
    }
  }
  function yf(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && zu(a));
  }
  function pf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && zu(e));
  }
  function An(e, t, a, l) {
    var i = (a & 335544064) === a;
    if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null; ) C0(e, t, a, l), t = t.sibling;
    else i && y0(t);
  }
  function C0(e, t, a, l) {
    var i = (a & 335544064) === a;
    i && t.alternate === null && t.return !== null && t.return.alternate !== null && _o(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        An(e, t, a, l), c & 2048 && Zu(9, t);
        break;
      case 1:
        An(e, t, a, l);
        break;
      case 3:
        An(e, t, a, l), i && vf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && zu(c)));
        break;
      case 12:
        if (c & 2048) {
          An(e, t, a, l), c = t.stateNode;
          try {
            var v = t.memoizedProps, y = v.id, O = v.onPostCommit;
            typeof O == "function" && O(y, t.alternate === null ? "mount" : "update", c.passiveEffectDuration, -0);
          } catch (D) {
            Fe(t, t.return, D);
          }
        } else An(e, t, a, l);
        break;
      case 31:
        An(e, t, a, l);
        break;
      case 13:
        An(e, t, a, l);
        break;
      case 23:
        break;
      case 22:
        v = t.stateNode, y = t.alternate, t.memoizedState !== null ? (i && y !== null && y.memoizedState === null && _o(y), v._visibility & 2 ? An(e, t, a, l) : $u(e, t)) : (i && y !== null && y.memoizedState !== null && _o(t), v._visibility & 2 ? An(e, t, a, l) : (v._visibility |= 2, Al(e, t, a, l, (t.subtreeFlags & 10256) !== 0 || !1))), c & 2048 && yf(y, t);
        break;
      case 24:
        An(e, t, a, l), c & 2048 && pf(t.alternate, t);
        break;
      case 30:
        i && (c = t.alternate, c !== null && (Jn(c.child, !0), Jn(t.child, !0))), An(e, t, a, l);
        break;
      default:
        An(e, t, a, l);
    }
  }
  function Al(e, t, a, l, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, v = t, y = a, O = l, D = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          Al(c, v, y, O, i), Zu(8, v);
          break;
        case 23:
          break;
        case 22:
          var U = v.stateNode;
          v.memoizedState !== null ? U._visibility & 2 ? Al(c, v, y, O, i) : $u(c, v) : (U._visibility |= 2, Al(c, v, y, O, i)), i && D & 2048 && yf(v.alternate, v);
          break;
        case 24:
          Al(c, v, y, O, i), i && D & 2048 && pf(v.alternate, v);
          break;
        default:
          Al(c, v, y, O, i);
      }
      t = t.sibling;
    }
  }
  function $u(e, t) {
    if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) {
      var a = e, l = t, i = l.flags;
      switch (l.tag) {
        case 22:
          $u(a, l), i & 2048 && yf(l.alternate, l);
          break;
        case 24:
          $u(a, l), i & 2048 && pf(l.alternate, l);
          break;
        default:
          $u(a, l);
      }
      t = t.sibling;
    }
  }
  var Mr = 8192;
  function jr(e, t, a) {
    if (e.subtreeFlags & Mr) for (e = e.child; e !== null; ) R0(e, t, a), e = e.sibling;
  }
  function R0(e, t, a) {
    switch (e.tag) {
      case 26:
        jr(e, t, a), e.flags & Mr && (e.memoizedState !== null ? RS(a, Zn, e.memoizedState, e.memoizedProps) : (e = e.stateNode, (t & 335544128) === t && Zy(a, e)));
        break;
      case 5:
        jr(e, t, a), e.flags & Mr && (e = e.stateNode, (t & 335544128) === t && Zy(a, e));
        break;
      case 3:
      case 4:
        var l = Zn;
        Zn = Fu(e.stateNode.containerInfo), jr(e, t, a), Zn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Mr, Mr = 16777216, jr(e, t, a), Mr = l) : jr(e, t, a));
        break;
      case 30:
        if ((e.flags & Mr) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var i = e.stateNode;
          i.paired = null, sn === null && (sn = /* @__PURE__ */ new Map()), sn.set(l, i);
        }
        jr(e, t, a);
        break;
      default:
        jr(e, t, a);
    }
  }
  function w0(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Lu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null) for (var a = 0; a < t.length; a++) {
        var l = t[a];
        Ct = l, x0(l, e);
      }
      w0(e);
    }
    if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) D0(e), e = e.sibling;
  }
  function D0(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Lu(e), e.flags & 2048 && Ga(9, e, e.return);
        break;
      case 3:
        Lu(e);
        break;
      case 12:
        Lu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Oo(e)) : Lu(e);
        break;
      default:
        Lu(e);
    }
  }
  function Oo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null) for (var a = 0; a < t.length; a++) {
        var l = t[a];
        Ct = l, x0(l, e);
      }
      w0(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ga(8, t, t.return), Oo(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Oo(t));
          break;
        default:
          Oo(t);
      }
      e = e.sibling;
    }
  }
  function x0(e, t) {
    for (; Ct !== null; ) {
      var a = Ct;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ga(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          zu(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, Ct = l;
      else e: for (a = e; Ct !== null; ) {
        l = Ct;
        var i = l.sibling, c = l.return;
        if (S0(l), l === a) {
          Ct = null;
          break e;
        }
        if (i !== null) {
          i.return = c, Ct = i;
          break e;
        }
        Ct = c;
      }
    }
  }
  var T1 = {
    getCacheForType: function(e) {
      var t = Mt(_t), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Mt(_t).controller.signal;
    }
  }, N1 = typeof WeakMap == "function" ? WeakMap : Map, Ye = 0, We = null, Me = null, Ve = 0, Qe = 0, fn = null, Qa = !1, Tl = !1, gf = !1, Sa = 0, st = 0, Fa = 0, Ur = 0, zo = 0, dn = 0, Nl = 0, qu = null, tn = null, _f = !1, Ao = 0, M0 = 0, To = 1 / 0, No = null, Ka = null, ut = 0, Hn = null, Vr = null, ea = 0, bf = 0, Sf = null, j0 = null, Cl = null, Rl = null, wl = null, ku = 0, Co = null;
  function vn() {
    return (Ye & 2) !== 0 && Ve !== 0 ? Ve & -Ve : ue.T !== null ? Df() : Zv();
  }
  function U0() {
    if (dn === 0) if ((Ve & 536870912) === 0 || xe) {
      var e = lt;
      lt <<= 1, (lt & 3932160) === 0 && (lt = 262144), dn = e;
    } else dn = 536870912;
    return e = jt.current, e !== null && (e.flags |= 32), dn;
  }
  function Dl(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = yy(fa(e.memoizedProps, a))), Rl === null && (Rl = []), Rl.push(t.bind(null, l));
    }
  }
  function nn(e, t, a) {
    (e === We && (Qe === 2 || Qe === 9) || e.cancelPendingCommit !== null) && (xl(e, 0), Ja(e, Ve, dn, !1)), su(e, a), ((Ye & 2) === 0 || e !== We) && (e === We && ((Ye & 2) === 0 && (Ur |= a), st === 4 && Ja(e, Ve, dn, !1)), ta(e));
  }
  function V0(e, t, a) {
    if ((Ye & 6) !== 0) throw Error(s(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || mr(e, t), i = l ? w1(e, t) : Of(e, t, !0), c = l;
    do {
      if (i === 0) {
        Tl && !l && Ja(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, c && !C1(a)) {
          i = Of(e, t, !1), c = !1;
          continue;
        }
        if (i === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c) var v = 0;
          else v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            t = v;
            e: {
              var y = e;
              i = qu;
              var O = y.current.memoizedState.isDehydrated;
              if (O && (xl(y, v).flags |= 256), v = Of(y, v, !1), v !== 2 && v !== 6) {
                if (gf && !O) {
                  y.errorRecoveryDisabledLanes |= c, Ur |= c, i = 4;
                  break e;
                }
                c = tn, tn = i, c !== null && (tn === null ? tn = c : tn.push.apply(tn, c));
              }
              i = v;
            }
            if (c = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          xl(e, 0), Ja(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, c = i, c) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              Ja(l, t, dn, !Qa);
              break e;
            case 2:
              tn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (i = Ao + 300 - qt(), 10 < i)) {
            if (Ja(l, t, dn, !Qa), Yn(l, 0, !0) !== 0) break e;
            ea = t, l.timeoutHandle = qf(Z0.bind(null, l, a, tn, No, _f, t, dn, Ur, Nl, Qa, c, "Throttled", -0, 0), i);
            break e;
          }
          Z0(l, a, tn, No, _f, t, dn, Ur, Nl, Qa, c, null, -0, 0);
        }
      }
      break;
    } while (!0);
    ta(e);
  }
  function Z0(e, t, a, l, i, c, v, y, O, D, U, $, R, M) {
    e.timeoutHandle = -1;
    var ae = t.subtreeFlags, fe = (c & 335544064) === c;
    if ($ = null, (fe || ae & 8192 || (ae & 16785408) === 16785408) && ($ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Gn
    }, sn = null, R0(t, c, $), fe && (ae = $, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (ae.count++, ae.waitingForViewTransition = !0, ae = Iu.bind(ae), fe.finished.then(ae, ae))), ae = (c & 62914560) === c ? Ao - qt() : (c & 4194048) === c ? M0 - qt() : 0, ae = wS($, ae), ae !== null)) {
      ea = c, e.cancelPendingCommit = ae(G0.bind(null, e, t, c, a, l, i, v, y, O, D, U, $, null, R, M)), Ja(e, c, v, !D);
      return;
    }
    G0(e, t, c, a, l, i, v, y, O, D, U, $);
  }
  function C1(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null))) for (var l = 0; l < a.length; l++) {
        var i = a[l], c = i.getSnapshot;
        i = i.value;
        try {
          if (!on(c(), i)) return !1;
        } catch {
          return !1;
        }
      }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null) a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ja(e, t, a, l) {
    t = hr(e, t), t &= ~zo, t &= ~Ur, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var c = 31 - G(i), v = 1 << c;
      l[c] = -1, i &= ~v;
    }
    a !== 0 && jv(e, a, t);
  }
  function Ro() {
    return (Ye & 6) === 0 ? (Yu(0, !1), !1) : !0;
  }
  function Ef() {
    if (Me !== null) {
      if (Qe === 0) var e = Me.return;
      else e = Me, ha = Or = null, Rs(e), gl = null, Nu = 0, e = Me;
      for (; e !== null; ) u0(e.alternate, e), e = e.return;
      Me = null;
    }
  }
  function xl(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, J1(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ea = 0, Ef(), We = e, Me = a = va(e.current, null), Ve = t, Qe = 0, fn = null, Qa = !1, Tl = mr(e, t), gf = !1, Nl = dn = zo = Ur = Fa = st = 0, tn = qu = null, _f = !1, Sa = hr(e, t), Vi(), a;
  }
  function B0(e, t) {
    Te = null, ue.H = io, t === pl || t === Qi ? (t = Gm(), Qe = 3) : t === ys ? (t = Gm(), Qe = 4) : Qe = t === Ys ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, fn = t, Me === null && (st = 1, oo(e, Sn(t, e.current)));
  }
  function H0() {
    var e = jt.current;
    return e === null ? !0 : (Ve & 4194048) === Ve ? $t === null : (Ve & 62914560) === Ve || (Ve & 536870912) !== 0 ? e === $t : !1;
  }
  function $0() {
    var e = ue.H;
    return ue.H = io, e === null ? io : e;
  }
  function L0() {
    var e = ue.A;
    return ue.A = T1, e;
  }
  function wo() {
    st = 4, Qa || (Ve & 4194048) !== Ve && jt.current !== null || (Tl = !0), (Fa & 134217727) === 0 && (Ur & 134217727) === 0 || We === null || Ja(We, Ve, dn, !1);
  }
  function Of(e, t, a) {
    var l = Ye;
    Ye |= 2;
    var i = $0(), c = L0();
    (We !== e || Ve !== t) && (No = null, xl(e, t)), t = !1;
    var v = st;
    e: do
      try {
        if (Qe !== 0 && Me !== null) {
          var y = Me, O = fn;
          switch (Qe) {
            case 8:
              Ef(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              jt.current === null && (t = !0);
              var D = Qe;
              if (Qe = 0, fn = null, Ml(e, y, O, D), a && Tl) {
                v = 0;
                break e;
              }
              break;
            default:
              D = Qe, Qe = 0, fn = null, Ml(e, y, O, D);
          }
        }
        R1(), v = st;
        break;
      } catch (U) {
        B0(e, U);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ha = Or = null, Ye = l, ue.H = i, ue.A = c, Me === null && (We = null, Ve = 0, Vi()), v;
  }
  function R1() {
    for (; Me !== null; ) q0(Me);
  }
  function w1(e, t) {
    var a = Ye;
    Ye |= 2;
    var l = $0(), i = L0();
    We !== e || Ve !== t ? (No = null, To = qt() + 500, xl(e, t)) : Tl = mr(e, t);
    e: do
      try {
        if (Qe !== 0 && Me !== null) {
          t = Me;
          var c = fn;
          t: switch (Qe) {
            case 1:
              Qe = 0, fn = null, Ml(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (km(c)) {
                Qe = 0, fn = null, k0(t);
                break;
              }
              t = function() {
                Qe !== 2 && Qe !== 9 || We !== e || (Qe = 7), ta(e);
              }, c.then(t, t);
              break e;
            case 3:
              Qe = 7;
              break e;
            case 4:
              Qe = 5;
              break e;
            case 7:
              km(c) ? (Qe = 0, fn = null, k0(t)) : (Qe = 0, fn = null, Ml(e, t, c, 7));
              break;
            case 5:
              var v = null;
              switch (Me.tag) {
                case 26:
                  v = Me.memoizedState;
                case 5:
                case 27:
                  var y = Me;
                  if (v ? Uy(v) : y.stateNode.complete) {
                    Qe = 0, fn = null;
                    var O = y.sibling;
                    if (O !== null) Me = O;
                    else {
                      var D = y.return;
                      D !== null ? (Me = D, Do(D)) : Me = null;
                    }
                    break t;
                  }
              }
              Qe = 0, fn = null, Ml(e, t, c, 5);
              break;
            case 6:
              Qe = 0, fn = null, Ml(e, t, c, 6);
              break;
            case 8:
              Ef(), st = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        D1();
        break;
      } catch (U) {
        B0(e, U);
      }
    while (!0);
    return ha = Or = null, ue.H = l, ue.A = i, Ye = a, Me !== null ? 0 : (We = null, Ve = 0, Vi(), st);
  }
  function D1() {
    for (; Me !== null && !Si(); ) q0(Me);
  }
  function q0(e) {
    var t = r0(e.alternate, e, Sa);
    e.memoizedProps = e.pendingProps, t === null ? Do(e) : Me = t;
  }
  function k0(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ih(a, t, t.pendingProps, t.type, void 0, Ve);
        break;
      case 11:
        t = Ih(a, t, t.pendingProps, t.type.render, t.ref, Ve);
        break;
      case 5:
        Rs(t);
        var l = t;
        l === Tt && (xe ? (qi(l), l.tag === 5 && l.stateNode != null && (et = l.stateNode)) : (qi(l), xe = !0));
      default:
        u0(a, t), t = Me = xm(t, Sa), t = r0(a, t, Sa);
    }
    e.memoizedProps = e.pendingProps, t === null ? Do(e) : Me = t;
  }
  function Ml(e, t, a, l) {
    ha = Or = null, Rs(t), gl = null, Nu = 0;
    var i = t.return;
    try {
      if (g1(e, i, t, a, Ve)) {
        st = 1, oo(e, Sn(a, e.current)), Me = null;
        return;
      }
    } catch (c) {
      if (i !== null) throw Me = i, c;
      st = 1, oo(e, Sn(a, e.current)), Me = null;
      return;
    }
    t.flags & 32768 ? (xe || l === 1 ? e = !0 : Tl || (Ve & 536870912) !== 0 ? e = !1 : (Qa = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = jt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Y0(t, e)) : Do(t);
  }
  function Do(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Y0(t, Qa);
        return;
      }
      e = t.return;
      var a = E1(t.alternate, t, Sa);
      if (a !== null) {
        Me = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Me = t;
        return;
      }
      Me = t = e;
    } while (t !== null);
    st === 0 && (st = 5);
  }
  function Y0(e, t) {
    do {
      var a = O1(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Me = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Me = e;
        return;
      }
      Me = e = a;
    } while (e !== null);
    st = 6, Me = null;
  }
  function G0(e, t, a, l, i, c, v, y, O, D, U, $) {
    e.cancelPendingCommit = null;
    do
      xo();
    while (ut !== 0);
    if ((Ye & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === We && (Me = We = null, Ve = 0), Vr = t, Hn = e, ea = a, Sf = i, j0 = l, x1(e, t, a, v, y, O, $);
    }
  }
  function x1(e, t, a, l, i, c, v) {
    var y = t.lanes | t.childLanes;
    if (bf = y, y |= as, yb(e, a, y, l, i, c), Rl = null, (a & 335544064) === a ? (wl = u1(e), l = 10262) : (wl = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, B1(vr, function() {
      return Nf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), po = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = ue.T, ue.T = null, i = Ee.p, Ee.p = 2, c = Ye, Ye |= 4;
      try {
        z1(e, t, a);
      } finally {
        Ye = c, Ee.p = i, ue.T = l;
      }
    }
    ut = 1, po ? Cl = nS(v, e.containerInfo, wl, zf, Af, j1, Tf, Nf, M1, null, null) : (zf(), Af(), Tf());
  }
  function M1(e) {
    ut !== 0 && (0, Hn.onRecoverableError)(e, { componentStack: null });
  }
  function j1() {
    ut === 3 && (ut = 0, N0(Vr, Hn), ut = 4);
  }
  function zf() {
    if (ut === 1) {
      ut = 0;
      var e = Hn, t = Vr, a = ea, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = ue.T, ue.T = null;
        var i = Ee.p;
        Ee.p = 2;
        var c = Ye;
        Ye |= 4;
        try {
          Hu = bo = !1, A0(t, e, a), a = Hf;
          var v = Em(e.containerInfo), y = a.focusedElem, O = a.selectionRange;
          if (v !== y && y && y.ownerDocument && Sm(y.ownerDocument.documentElement, y)) {
            if (O !== null && Pc(y)) {
              var D = O.start, U = O.end;
              if (U === void 0 && (U = D), "selectionStart" in y) y.selectionStart = D, y.selectionEnd = Math.min(U, y.value.length);
              else {
                var $ = y.ownerDocument || document, R = $ && $.defaultView || window;
                if (R.getSelection) {
                  var M = R.getSelection(), ae = y.textContent.length, fe = Math.min(O.start, ae), Ne = O.end === void 0 ? fe : Math.min(O.end, ae);
                  !M.extend && fe > Ne && (v = Ne, Ne = fe, fe = v);
                  var w = bm(y, fe), A = bm(y, Ne);
                  if (w && A && (M.rangeCount !== 1 || M.anchorNode !== w.node || M.anchorOffset !== w.offset || M.focusNode !== A.node || M.focusOffset !== A.offset)) {
                    var x = $.createRange();
                    x.setStart(w.node, w.offset), M.removeAllRanges(), fe > Ne ? (M.addRange(x), M.extend(A.node, A.offset)) : (x.setEnd(A.node, A.offset), M.addRange(x));
                  }
                }
              }
            }
            for ($ = [], M = y; M = M.parentNode; ) M.nodeType === 1 && $.push({
              element: M,
              left: M.scrollLeft,
              top: M.scrollTop
            });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < $.length; y++) {
              var H = $[y];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          Ll = !!Bf, Hf = Bf = null;
        } finally {
          Ye = c, Ee.p = i, ue.T = l;
        }
      }
      e.current = t, ut = 2;
    }
  }
  function Af() {
    if (ut === 2) {
      ut = 0;
      var e = Hn, t = Vr, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = ue.T, ue.T = null;
        var l = Ee.p;
        Ee.p = 2;
        var i = Ye;
        Ye |= 4;
        try {
          _0(e, t.alternate, t);
        } finally {
          Ye = i, Ee.p = l, ue.T = a;
        }
      }
      ut = 3;
    }
  }
  function Tf() {
    if (ut === 4 || ut === 3) {
      ut = 0;
      var e = Cl;
      Cl = null, Ei();
      var t = Hn, a = Vr, l = ea, i = j0, c = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & c) !== 0 || (a.flags & c) !== 0 ? ut = 5 : (ut = 0, Vr = Hn = null, X0(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (Ka = null), jc(l), a = a.stateNode, Q && typeof Q.onCommitFiberRoot == "function") try {
        Q.onCommitFiberRoot(Z, a, void 0, (a.current.flags & 128) === 128);
      } catch {
      }
      if (i !== null) {
        a = ue.T, c = Ee.p, Ee.p = 2, ue.T = null;
        try {
          for (var v = t.onRecoverableError, y = 0; y < i.length; y++) {
            var O = i[y];
            v(O.value, { componentStack: O.stack });
          }
        } finally {
          ue.T = a, Ee.p = c;
        }
      }
      if (i = Rl, v = wl, wl = null, i !== null && (Rl = null, v === null && (v = []), e !== null)) for (O = 0; O < i.length; O++) a = (0, i[O])(v), a !== void 0 && e.finished.finally(a);
      (ea & 3) !== 0 && xo(), ta(t), c = t.pendingLanes, (l & 261930) !== 0 && (c & 42) !== 0 ? t === Co ? ku++ : (ku = 0, Co = t) : (ku = 0, Co = null), Yu(0, !1);
    }
  }
  function X0(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, zu(t)));
  }
  function xo() {
    return Cl !== null && (Cl.skipTransition(), Cl = null), zf(), Af(), Tf(), Nf();
  }
  function Nf() {
    if (ut !== 5) return !1;
    var e = Hn, t = bf;
    bf = 0;
    var a = jc(ea), l = ue.T, i = Ee.p;
    try {
      Ee.p = 32 > a ? 32 : a, ue.T = null, a = Sf, Sf = null;
      var c = Hn, v = ea;
      if (ut = 0, Vr = Hn = null, ea = 0, (Ye & 6) !== 0) throw Error(s(331));
      var y = Ye;
      if (Ye |= 4, D0(c.current), C0(c, c.current, v, a), Ye = y, Yu(0, !1), Q && typeof Q.onPostCommitFiberRoot == "function") try {
        Q.onPostCommitFiberRoot(Z, c);
      } catch {
      }
      return !0;
    } finally {
      Ee.p = i, ue.T = l, X0(e, t);
    }
  }
  function Q0(e, t, a) {
    t = Sn(a, t), t = ks(e.stateNode, t, 2), e = La(e, t, 2), e !== null && (su(e, 2), ta(e));
  }
  function Fe(e, t, a) {
    if (e.tag === 3) Q0(e, e, a);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Q0(t, e, a);
        break;
      } else if (t.tag === 1) {
        var l = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ka === null || !Ka.has(l))) {
          e = Sn(a, e), a = kh(2), l = La(t, a, 2), l !== null && (Yh(a, l, t, e), su(l, 2), ta(l));
          break;
        }
      }
      t = t.return;
    }
  }
  function Cf(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new N1();
      var i = /* @__PURE__ */ new Set();
      l.set(t, i);
    } else i = l.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(t, i));
    i.has(a) || (gf = !0, i.add(a), e = U1.bind(null, e, t, a), t.then(e, e));
  }
  function U1(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, We === e && (Ve & a) === a && ((st === 4 || st === 3 && (Ve & 62914560) === Ve && 300 > qt() - Ao) && (Ye & 2) === 0 ? xl(e, 0) : zo |= a, Nl === Ve && (Nl = 0)), ta(e);
  }
  function F0(e, t) {
    t === 0 && (t = Oi()), e = br(e, t), e !== null && (su(e, t), ta(e));
  }
  function V1(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), F0(e, a);
  }
  function Z1(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, i = e.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    l !== null && l.delete(t), F0(e, a);
  }
  function B1(e, t) {
    return Ir(e, t);
  }
  var jl = null, Ul = null, Rf = !1, Mo = !1, wf = !1, Ia = 0;
  function ta(e) {
    e !== Ul && e.next === null && (Ul === null ? jl = Ul = e : Ul = Ul.next = e), Mo = !0, Rf || (Rf = !0, $1());
  }
  function Yu(e, t) {
    if (!wf && Mo) {
      wf = !0;
      do
        for (var a = !1, l = jl; l !== null; ) {
          if (!t) if (e !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var c = 0;
            else {
              var v = l.suspendedLanes, y = l.pingedLanes;
              c = (1 << 31 - G(42 | e) + 1) - 1, c &= i & ~(v & ~y), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = !0, P0(l, c));
          } else c = Ve, c = Yn(l, l === We ? c : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (c & 3) === 0 || mr(l, c) || (a = !0, P0(l, c));
          l = l.next;
        }
      while (a);
      wf = !1;
    }
  }
  function H1() {
    K0();
  }
  function K0() {
    Mo = Rf = !1;
    var e = 0;
    Ia !== 0 && K1() && (e = Ia);
    for (var t = qt(), a = null, l = jl; l !== null; ) {
      var i = l.next, c = J0(l, t);
      c === 0 ? (l.next = null, a === null ? jl = i : a.next = i, i === null && (Ul = a)) : (a = l, (e !== 0 || (c & 3) !== 0) && (Mo = !0)), l = i;
    }
    ut !== 0 && ut !== 5 || Yu(e, !1), Ia !== 0 && (Ia = 0);
  }
  function J0(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var v = 31 - G(c), y = 1 << v, O = i[v];
      O === -1 ? ((y & a) === 0 || (y & l) !== 0) && (i[v] = Pr(y, t)) : O <= t && (e.expiredLanes |= y), c &= ~y;
    }
    if (t = We, a = Ve, a = Yn(e, e === t ? a : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l = e.callbackNode, a === 0 || e === t && (Qe === 2 || Qe === 9) || e.cancelPendingCommit !== null) return l !== null && l !== null && cu(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || mr(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && cu(l), jc(a)) {
        case 2:
        case 8:
          a = xc;
          break;
        case 32:
          a = vr;
          break;
        case 268435456:
          a = z;
          break;
        default:
          a = vr;
      }
      return l = I0.bind(null, e), a = Ir(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && cu(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function I0(e, t) {
    if (ut !== 0 && ut !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (xo() && e.callbackNode !== a) return null;
    var l = Ve;
    return l = Yn(e, e === We ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l === 0 ? null : (V0(e, l, t), J0(e, qt()), e.callbackNode != null && e.callbackNode === a ? I0.bind(null, e) : null);
  }
  function P0(e, t) {
    if (xo()) return null;
    V0(e, t, !0);
  }
  function $1() {
    I1(function() {
      (Ye & 6) !== 0 ? Ir(Dc, H1) : K0();
    });
  }
  function Df() {
    if (Ia === 0) {
      var e = Tr;
      e === 0 && (e = He, He <<= 1, (He & 261888) === 0 && (He = 256)), Ia = e;
    }
    return Ia;
  }
  function W0(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ci(e);
  }
  function L1(e, t, a, l, i) {
    if (t === "submit" && a && a.stateNode === i) {
      var c = W0((i[It] || null).action), v = l.submitter;
      v && (t = (t = v[It] || null) ? W0(t.formAction) : v.getAttribute("formAction"), t !== null && (c = t, v = null));
      var y = new xi("action", "action", null, l, i);
      e.push({
        event: y,
        listeners: [{
          instance: null,
          listener: function() {
            if (l.defaultPrevented) {
              if (Ia !== 0) {
                var O = new FormData(i, v);
                Bs(a, {
                  pending: !0,
                  data: O,
                  method: i.method,
                  action: c
                }, null, O);
              }
            } else typeof c == "function" && (y.preventDefault(), O = new FormData(i, v), Bs(a, {
              pending: !0,
              data: O,
              method: i.method,
              action: c
            }, c, O));
          },
          currentTarget: i
        }]
      });
    }
  }
  for (var xf = 0; xf < ns.length; xf++) {
    var Mf = ns[xf];
    Un(Mf.toLowerCase(), "on" + (Mf[0].toUpperCase() + Mf.slice(1)));
  }
  Un(Am, "onAnimationEnd"), Un(Tm, "onAnimationIteration"), Un(Nm, "onAnimationStart"), Un("dblclick", "onDoubleClick"), Un("focusin", "onFocus"), Un("focusout", "onBlur"), Un(Pb, "onTransitionRun"), Un(Wb, "onTransitionStart"), Un(e1, "onTransitionCancel"), Un(Cm, "onTransitionEnd"), al("onMouseEnter", ["mouseout", "mouseover"]), al("onMouseLeave", ["mouseout", "mouseover"]), al("onPointerEnter", ["pointerout", "pointerover"]), al("onPointerLeave", ["pointerout", "pointerover"]), pr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), pr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), pr("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), pr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), pr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), pr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Gu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), q1 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gu));
  function ey(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], i = l.event;
      l = l.listeners;
      e: {
        var c = void 0;
        if (t) for (var v = l.length - 1; 0 <= v; v--) {
          var y = l[v], O = y.instance, D = y.currentTarget;
          if (y = y.listener, O !== c && i.isPropagationStopped()) break e;
          c = y, i.currentTarget = D;
          try {
            c(i);
          } catch (U) {
            Ui(U);
          }
          i.currentTarget = null, c = O;
        }
        else for (v = 0; v < l.length; v++) {
          if (y = l[v], O = y.instance, D = y.currentTarget, y = y.listener, O !== c && i.isPropagationStopped()) break e;
          c = y, i.currentTarget = D;
          try {
            c(i);
          } catch (U) {
            Ui(U);
          }
          i.currentTarget = null, c = O;
        }
      }
    }
  }
  function je(e, t) {
    var a = t[Hv];
    a === void 0 && (a = t[Hv] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (ty(t, e, 2, !1), a.add(l));
  }
  function jf(e, t, a) {
    var l = 0;
    t && (l |= 4), ty(a, e, l, t);
  }
  var jo = "_reactListening" + Math.random().toString(36).slice(2);
  function Uf(e) {
    if (!e[jo]) {
      e[jo] = !0, qv.forEach(function(a) {
        a !== "selectionchange" && (q1.has(a) || jf(a, !1, e), jf(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[jo] || (t[jo] = !0, jf("selectionchange", !1, t));
    }
  }
  function ty(e, t, a, l) {
    switch (Gy(t)) {
      case 2:
        var i = jS;
        break;
      case 8:
        i = US;
        break;
      default:
        i = td;
    }
    a = i.bind(null, t, a, e), i = void 0, !qc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), l ? i !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, a, !0) : i !== void 0 ? e.addEventListener(t, a, { passive: i }) : e.addEventListener(t, a, !1);
  }
  function Vf(e, t, a, l, i) {
    var c = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null) e: for (; ; ) {
      if (l === null) return;
      var v = l.tag;
      if (v === 3 || v === 4) {
        var y = l.stateNode.containerInfo;
        if (y === i) break;
        if (v === 4) for (v = l.return; v !== null; ) {
          var O = v.tag;
          if ((O === 3 || O === 4) && v.stateNode.containerInfo === i) return;
          v = v.return;
        }
        for (; y !== null; ) {
          if (v = yr(y), v === null) return;
          if (O = v.tag, O === 5 || O === 6 || O === 26 || O === 27) {
            l = c = v;
            continue e;
          }
          y = y.parentNode;
        }
      }
      l = l.return;
    }
    tm(function() {
      var D = c, U = $c(a), $ = [];
      e: {
        var R = Rm.get(e);
        if (R !== void 0) {
          var M = xi, ae = e;
          switch (e) {
            case "keypress":
              if (wi(a) === 0) break e;
            case "keydown":
            case "keyup":
              M = jb;
              break;
            case "focusin":
              ae = "focus", M = Xc;
              break;
            case "focusout":
              ae = "blur", M = Xc;
              break;
            case "beforeblur":
            case "afterblur":
              M = Xc;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = rm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = Nb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = Vb;
              break;
            case Am:
            case Tm:
            case Nm:
              M = Cb;
              break;
            case Cm:
              M = Zb;
              break;
            case "scroll":
            case "scrollend":
              M = Tb;
              break;
            case "wheel":
              M = Bb;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = Rb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = um;
              break;
            case "submit":
              M = Ub;
              break;
            case "toggle":
            case "beforetoggle":
              M = Hb;
          }
          var fe = (t & 4) !== 0, Ne = !fe && (e === "scroll" || e === "scrollend"), w = fe ? R !== null ? R + "Capture" : null : R;
          fe = [];
          for (var A = D, x; A !== null; ) {
            var H = A;
            if (x = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || x === null || w === null || (H = vu(A, w), H != null && fe.push(Xu(A, H, x))), Ne) break;
            A = A.return;
          }
          0 < fe.length && (R = new M(R, ae, null, a, U), $.push({
            event: R,
            listeners: fe
          }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", M && a !== Hc && (ae = a.relatedTarget || a.fromElement) && (yr(ae) || ae[el])) break e;
          (R || M) && (ae = U.window === U ? U : (M = U.ownerDocument) ? M.defaultView || M.parentWindow : window, R ? (M = a.relatedTarget || a.toElement, R = D, M = M ? yr(M) : null, M !== null && (Ne = d(M), fe = M.tag, M !== Ne || fe !== 5 && fe !== 27 && fe !== 6) && (M = null)) : (R = null, M = D), R !== M && (fe = rm, H = "onMouseLeave", w = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (fe = um, H = "onPointerLeave", w = "onPointerEnter", A = "pointer"), Ne = R == null ? ae : du(R), x = M == null ? ae : du(M), ae = new fe(H, A + "leave", R, a, U), ae.target = Ne, ae.relatedTarget = x, H = null, yr(U) === D && (fe = new fe(w, A + "enter", M, a, U), fe.target = x, fe.relatedTarget = Ne, H = fe), Ne = H, fe = R && M ? be(R, M, k1) : null, R !== null && ny($, ae, R, fe, !1), M !== null && Ne !== null && ny($, Ne, M, fe, !0)));
        }
        e: {
          if (R = D ? du(D) : window, M = R.nodeName && R.nodeName.toLowerCase(), M === "select" || M === "input" && R.type === "file") var oe = mm;
          else if (dm(R)) if (hm) oe = Kb;
          else {
            oe = Qb;
            var Ze = Xb;
          }
          else M = R.nodeName, !M || M.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? D && Bc(D.elementType) && (oe = mm) : oe = Fb;
          if (oe && (oe = oe(e, D))) {
            vm($, oe, a, U);
            break e;
          }
          Ze && Ze(e, R, D);
        }
        switch (Ze = D ? du(D) : window, e) {
          case "focusin":
            (dm(Ze) || Ze.contentEditable === "true") && (cl = Ze, Wc = D, Su = null);
            break;
          case "focusout":
            Su = Wc = cl = null;
            break;
          case "mousedown":
            es = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            es = !1, Om($, a, U);
            break;
          case "selectionchange":
            if (Ib) break;
          case "keydown":
          case "keyup":
            Om($, a, U);
        }
        var ye;
        if (Fc) e: {
          switch (e) {
            case "compositionstart":
              var Oe = "onCompositionStart";
              break e;
            case "compositionend":
              Oe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Oe = "onCompositionUpdate";
              break e;
          }
          Oe = void 0;
        }
        else ol ? sm(e, a) && (Oe = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (im && a.locale !== "ko" && (ol || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && ol && (ye = nm()) : (xa = U, kc = "value" in xa ? xa.value : xa.textContent, ol = !0)), Ze = Uo(D, Oe), 0 < Ze.length && (Oe = new lm(Oe, e, null, a, U), $.push({
          event: Oe,
          listeners: Ze
        }), ye ? Oe.data = ye : (ye = fm(a), ye !== null && (Oe.data = ye)))), (ye = Lb ? qb(e, a) : kb(e, a)) && (Oe = Uo(D, "onBeforeInput"), 0 < Oe.length && (Ze = new lm("onBeforeInput", "beforeinput", null, a, U), $.push({
          event: Ze,
          listeners: Oe
        }), Ze.data = ye)), L1($, e, D, a, U);
      }
      ey($, t);
    });
  }
  function Xu(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Uo(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var i = e, c = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || c === null || (i = vu(e, a), i != null && l.unshift(Xu(e, i, c)), i = vu(e, t), i != null && l.push(Xu(e, i, c))), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function k1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ny(e, t, a, l, i) {
    for (var c = t._reactName, v = []; a !== null && a !== l; ) {
      var y = a, O = y.alternate, D = y.stateNode;
      if (y = y.tag, O !== null && O === l) break;
      y !== 5 && y !== 26 && y !== 27 || D === null || (O = D, i ? (D = vu(a, c), D != null && v.unshift(Xu(a, D, O))) : i || (D = vu(a, c), D != null && v.push(Xu(a, D, O)))), a = a.return;
    }
    v.length !== 0 && e.push({
      event: t,
      listeners: v
    });
  }
  var Y1 = /\r\n?/g, G1 = /\u0000|\uFFFD/g;
  function ay(e) {
    return (typeof e == "string" ? e : "" + e).replace(Y1, `
`).replace(G1, "");
  }
  function ry(e, t) {
    return t = ay(t), ay(e) === t;
  }
  function Ke(e, t, a, l, i, c) {
    switch (a) {
      case "children":
        if (typeof l == "string") t === "body" || t === "textarea" && l === "" || ll(e, l);
        else if (typeof l == "number" || typeof l == "bigint") t !== "body" && ll(e, "" + l);
        else return;
        break;
      case "className":
        Ni(e, "class", l);
        break;
      case "tabIndex":
        Ni(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ni(e, a, l);
        break;
      case "style":
        Wv(e, l, c);
        return;
      case "data":
        if (t !== "object") {
          Ni(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Ci(l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break;
        } else typeof c == "function" && (a === "formAction" ? (t !== "input" && Ke(e, t, "name", i.name, i, null), Ke(e, t, "formEncType", i.formEncType, i, null), Ke(e, t, "formMethod", i.formMethod, i, null), Ke(e, t, "formTarget", i.formTarget, i, null)) : (Ke(e, t, "encType", i.encType, i, null), Ke(e, t, "method", i.method, i, null), Ke(e, t, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Ci(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Gn);
        return;
      case "onScroll":
        l != null && je("scroll", e);
        return;
      case "onScrollEnd":
        l != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(s(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(s(60));
            c?.__html !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Ci(l), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        je("beforetoggle", e), je("toggle", e), Ti(e, "popover", l);
        break;
      case "xlinkActuate":
        ca(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        ca(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        ca(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        ca(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        ca(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        ca(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        ca(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        ca(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        ca(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        Ti(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") a = zb.get(a) || a, Ti(e, a, l);
        else return;
    }
    qe = !0;
  }
  function Zf(e, t, a, l, i, c) {
    switch (a) {
      case "style":
        Wv(e, l, c);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(s(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(s(60));
            c?.__html !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") ll(e, l);
        else if (typeof l == "number" || typeof l == "bigint") ll(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && je("scroll", e);
        return;
      case "onScrollEnd":
        l != null && je("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Gn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!kv.hasOwnProperty(a)) e: {
          if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), c = a.slice(2, i ? a.length - 7 : void 0), t = e[It] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(c, t, i), typeof l == "function")) {
            typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(c, l, i);
            break e;
          }
          qe = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Ti(e, a, l);
        }
        return;
    }
    qe = !0;
  }
  function Zt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        je("error", e), je("load", e);
        var l = !1, i = !1, c;
        for (c in a) if (a.hasOwnProperty(c)) {
          var v = a[c];
          if (v != null) switch (c) {
            case "src":
              l = !0;
              break;
            case "srcSet":
              i = !0;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(s(137, t));
            default:
              Ke(e, t, c, v, a, null);
          }
        }
        i && Ke(e, t, "srcSet", a.srcSet, a, null), l && Ke(e, t, "src", a.src, a, null);
        return;
      case "input":
        je("invalid", e);
        var y = c = v = i = null, O = null, D = null;
        for (l in a) if (a.hasOwnProperty(l)) {
          var U = a[l];
          if (U != null) switch (l) {
            case "name":
              i = U;
              break;
            case "type":
              v = U;
              break;
            case "checked":
              O = U;
              break;
            case "defaultChecked":
              D = U;
              break;
            case "value":
              c = U;
              break;
            case "defaultValue":
              y = U;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (U != null) throw Error(s(137, t));
              break;
            default:
              Ke(e, t, l, U, a, null);
          }
        }
        Kv(e, c, y, O, D, v, i, !1);
        return;
      case "select":
        je("invalid", e), l = v = c = null;
        for (i in a) if (a.hasOwnProperty(i) && (y = a[i], y != null)) switch (i) {
          case "value":
            c = y;
            break;
          case "defaultValue":
            v = y;
            break;
          case "multiple":
            l = y;
          default:
            Ke(e, t, i, y, a, null);
        }
        t = c, a = v, e.multiple = !!l, t != null ? rl(e, !!l, t, !1) : a != null && rl(e, !!l, a, !0);
        return;
      case "textarea":
        je("invalid", e), c = i = l = null;
        for (v in a) if (a.hasOwnProperty(v) && (y = a[v], y != null)) switch (v) {
          case "value":
            l = y;
            break;
          case "defaultValue":
            i = y;
            break;
          case "children":
            c = y;
            break;
          case "dangerouslySetInnerHTML":
            if (y != null) throw Error(s(91));
            break;
          default:
            Ke(e, t, v, y, a, null);
        }
        Iv(e, l, i, c);
        return;
      case "option":
        for (O in a) a.hasOwnProperty(O) && (l = a[O], l != null) && (O === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Ke(e, t, O, l, a, null));
        return;
      case "dialog":
        je("beforetoggle", e), je("toggle", e), je("cancel", e), je("close", e);
        break;
      case "iframe":
      case "object":
        je("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Gu.length; l++) je(Gu[l], e);
        break;
      case "image":
        je("error", e), je("load", e);
        break;
      case "details":
        je("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        je("error", e), je("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (D in a) if (a.hasOwnProperty(D) && (l = a[D], l != null)) switch (D) {
          case "children":
          case "dangerouslySetInnerHTML":
            throw Error(s(137, t));
          default:
            Ke(e, t, D, l, a, null);
        }
        return;
      default:
        if (Bc(t)) {
          for (U in a) a.hasOwnProperty(U) && (l = a[U], l !== void 0 && Zf(e, t, U, l, a, void 0));
          return;
        }
    }
    for (y in a) a.hasOwnProperty(y) && (l = a[y], l != null && Ke(e, t, y, l, a, null));
  }
  var X1 = {};
  function Q1(e, t, a, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, c = null, v = null, y = null, O = null, D = null, U = null;
        for (M in a) {
          var $ = a[M];
          if (a.hasOwnProperty(M) && $ != null) switch (M) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              O = $;
            default:
              l.hasOwnProperty(M) || Ke(e, t, M, null, l, $);
          }
        }
        for (var R in l) {
          var M = l[R];
          if ($ = a[R], l.hasOwnProperty(R) && (M != null || $ != null)) switch (R) {
            case "type":
              M !== $ && (qe = !0), c = M;
              break;
            case "name":
              M !== $ && (qe = !0), i = M;
              break;
            case "checked":
              M !== $ && (qe = !0), D = M;
              break;
            case "defaultChecked":
              M !== $ && (qe = !0), U = M;
              break;
            case "value":
              M !== $ && (qe = !0), v = M;
              break;
            case "defaultValue":
              M !== $ && (qe = !0), y = M;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (M != null) throw Error(s(137, t));
              break;
            default:
              M !== $ && Ke(e, t, R, M, l, $);
          }
        }
        Vc(e, v, y, O, D, U, c, i);
        return;
      case "select":
        M = v = y = R = null;
        for (c in a) if (O = a[c], a.hasOwnProperty(c) && O != null) switch (c) {
          case "value":
            break;
          case "multiple":
            M = O;
          default:
            l.hasOwnProperty(c) || Ke(e, t, c, null, l, O);
        }
        for (i in l) if (c = l[i], O = a[i], l.hasOwnProperty(i) && (c != null || O != null)) switch (i) {
          case "value":
            c !== O && (qe = !0), R = c;
            break;
          case "defaultValue":
            c !== O && (qe = !0), y = c;
            break;
          case "multiple":
            c !== O && (qe = !0), v = c;
          default:
            c !== O && Ke(e, t, i, c, l, O);
        }
        t = y, a = v, l = M, R != null ? rl(e, !!a, R, !1) : !!l != !!a && (t != null ? rl(e, !!a, t, !0) : rl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        M = R = null;
        for (y in a) if (i = a[y], a.hasOwnProperty(y) && i != null && !l.hasOwnProperty(y)) switch (y) {
          case "value":
            break;
          case "children":
            break;
          default:
            Ke(e, t, y, null, l, i);
        }
        for (v in l) if (i = l[v], c = a[v], l.hasOwnProperty(v) && (i != null || c != null)) switch (v) {
          case "value":
            i !== c && (qe = !0), R = i;
            break;
          case "defaultValue":
            i !== c && (qe = !0), M = i;
            break;
          case "children":
            break;
          case "dangerouslySetInnerHTML":
            if (i != null) throw Error(s(91));
            break;
          default:
            i !== c && Ke(e, t, v, i, l, c);
        }
        Jv(e, R, M);
        return;
      case "option":
        for (var ae in a) R = a[ae], a.hasOwnProperty(ae) && R != null && !l.hasOwnProperty(ae) && (ae === "selected" ? e.selected = !1 : Ke(e, t, ae, null, l, R));
        for (O in l) R = l[O], M = a[O], l.hasOwnProperty(O) && R !== M && (R != null || M != null) && (O === "selected" ? (R !== M && (qe = !0), e.selected = R && typeof R != "function" && typeof R != "symbol") : Ke(e, t, O, R, l, M));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var fe in a) R = a[fe], a.hasOwnProperty(fe) && R != null && !l.hasOwnProperty(fe) && Ke(e, t, fe, null, l, R);
        for (D in l) if (R = l[D], M = a[D], l.hasOwnProperty(D) && R !== M && (R != null || M != null)) switch (D) {
          case "children":
          case "dangerouslySetInnerHTML":
            if (R != null) throw Error(s(137, t));
            break;
          default:
            Ke(e, t, D, R, l, M);
        }
        return;
      default:
        if (Bc(t)) {
          for (var Ne in a) R = a[Ne], a.hasOwnProperty(Ne) && R !== void 0 && !l.hasOwnProperty(Ne) && Zf(e, t, Ne, void 0, l, R);
          for (U in l) R = l[U], M = a[U], !l.hasOwnProperty(U) || R === M || R === void 0 && M === void 0 || Zf(e, t, U, R, l, M);
          return;
        }
    }
    for (var w in a) R = a[w], a.hasOwnProperty(w) && R != null && !l.hasOwnProperty(w) && Ke(e, t, w, null, l, R);
    for ($ in l) R = l[$], M = a[$], !l.hasOwnProperty($) || R === M || R == null && M == null || Ke(e, t, $, R, l, M);
  }
  function ly(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function F1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var i = a[l], c = i.transferSize, v = i.initiatorType, y = i.duration;
        if (c && y && ly(v)) {
          for (v = 0, y = i.responseEnd, l += 1; l < a.length; l++) {
            var O = a[l], D = O.startTime;
            if (D > y) break;
            var U = O.transferSize, $ = O.initiatorType;
            U && ly($) && (O = O.responseEnd, v += U * (O < y ? 1 : (y - D) / (O - D)));
          }
          if (--l, t += 8 * (c + v) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Bf = null, Hf = null;
  function Qu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function uy(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function iy(e, t) {
    if (e === 0) switch (t) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function oy(e, t, a, l) {
    return a = Qu(a).createElement(e), a[xt] = l, a[It] = t, Zt(a, e, t), At(a), a;
  }
  function $f(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Lf = null;
  function K1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Lf ? !1 : (Lf = e, !0) : (Lf = null, !1);
  }
  var qf = typeof setTimeout == "function" ? setTimeout : void 0, J1 = typeof clearTimeout == "function" ? clearTimeout : void 0, cy = typeof Promise == "function" ? Promise : void 0, sy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : qf, I1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof cy < "u" ? function(e) {
    return cy.resolve(null).then(e).catch(P1);
  } : qf;
  function P1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Pa(e) {
    return e === "head";
  }
  function fy(e, t) {
    var a = t, l = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8) if (a = i.data, a === "/$" || a === "/&") {
        if (l === 0) {
          e.removeChild(i), ql(t);
          return;
        }
        l--;
      } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") l++;
      else if (a === "html") Jf(e.ownerDocument.documentElement);
      else if (a === "head") {
        a = e.ownerDocument.head, Jf(a);
        for (var c = a.firstChild; c; ) {
          var v = c.nextSibling, y = c.nodeName;
          c[fu] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = v;
        }
      } else a === "body" && Jf(e.ownerDocument.body);
      a = i;
    } while (a);
    ql(t);
  }
  function dy(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8) if (a = l.data, a === "/$") {
        if (e === 0) break;
        e--;
      } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function vy(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else for (var i = l = 0; i < t.length; i++) {
        var c = t[i];
        0 < c.width && 0 < c.height && l++;
      }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function my(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function hy(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function kf(e) {
    return hy(e.getBoundingClientRect(), getComputedStyle(e), e);
  }
  function W1(e) {
    var t = e.getBoundingClientRect();
    t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
    var a = getComputedStyle(e);
    return hy(t, a, e);
  }
  function eS(e) {
    return e.documentElement.clientHeight;
  }
  function tS(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function nS(e, t, a, l, i, c, v, y, O) {
    var D = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var U = D.startViewTransition({
        update: function() {
          var R = D.defaultView, M = R.navigation && R.navigation.transition, ae = D.fonts.status;
          l();
          var fe = [];
          if (ae === "loaded" && (eS(D), D.fonts.status === "loading" && fe.push(D.fonts.ready)), ae = fe.length, e !== null) for (var Ne = e.suspenseyImages, w = 0, A = 0; A < Ne.length; A++) {
            var x = Ne[A];
            if (!x.complete) {
              var H = x.getBoundingClientRect();
              if (0 < H.bottom && 0 < H.right && H.top < R.innerHeight && H.left < R.innerWidth) {
                if (w += Vy(x), w > Bo) {
                  fe.length = ae;
                  break;
                }
                x = new Promise(tS.bind(x)), fe.push(x);
              }
            }
          }
          if (0 < fe.length) return R = Promise.race([Promise.all(fe), new Promise(function(oe) {
            return setTimeout(oe, 500);
          })]).then(i, i), (M ? Promise.allSettled([M.finished, R]) : R).then(c, c);
          if (i(), M) return M.finished.then(c, c);
          c();
        },
        types: a
      });
      D.__reactViewTransition = U;
      var $ = [];
      return U.ready.then(function() {
        for (var R = D.documentElement.getAnimations({ subtree: !0 }), M = 0; M < R.length; M++) {
          var ae = R[M], fe = ae.effect, Ne = fe.pseudoElement;
          if (Ne != null && Ne.startsWith("::view-transition")) {
            $.push(ae), ae = fe.getKeyframes();
            for (var w = Ne = void 0, A = !0, x = 0; x < ae.length; x++) {
              var H = ae[x], oe = H.width;
              if (Ne === void 0) Ne = oe;
              else if (Ne !== oe) {
                A = !1;
                break;
              }
              if (oe = H.height, w === void 0) w = oe;
              else if (w !== oe) {
                A = !1;
                break;
              }
              delete H.width, delete H.height, H.transform === "none" && delete H.transform;
            }
            A && Ne !== void 0 && w !== void 0 && (fe.setKeyframes(ae), A = getComputedStyle(fe.target, fe.pseudoElement), A.width !== Ne || A.height !== w) && (A = ae[0], A.width = Ne, A.height = w, A = ae[ae.length - 1], A.width = Ne, A.height = w, fe.setKeyframes(ae));
          }
        }
        v();
      }, function(R) {
        D.__reactViewTransition === U && (D.__reactViewTransition = null);
        try {
          typeof R == "object" && R !== null && R.name === "InvalidStateError" && (R.message === "View transition was skipped because document visibility state is hidden." || R.message === "Skipping view transition because document visibility state has become hidden." || R.message === "Skipping view transition because viewport size changed." || R.message === "Transition was aborted because of invalid state") && (R = null), R !== null && O(R);
        } finally {
          l(), i(), v();
        }
      }), U.finished.finally(function() {
        for (var R = 0; R < $.length; R++) $[R].cancel();
        D.__reactViewTransition === U && (D.__reactViewTransition = null), y();
      }), U;
    } catch {
      return l(), i(), v(), null;
    }
  }
  function Zr(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Zr.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ve({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Zr.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], i = 0; i < a.length; i++) {
      var c = a[i].effect;
      c !== null && c.target === e && c.pseudoElement === t && l.push(a[i]);
    }
    return l;
  }, Zr.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function yy(e) {
    return {
      name: e,
      group: new Zr("group", e),
      imagePair: new Zr("image-pair", e),
      old: new Zr("old", e),
      new: new Zr("new", e)
    };
  }
  function mn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  mn.prototype.addEventListener = function(e, t, a) {
    var l = null, i = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (gy(c, e, t, a) === -1) {
        var v = this, y = t;
        a != null && typeof a != "boolean" && a.once === !0 && (y = function(O) {
          v.removeEventListener(e, t, a), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), l !== null && (i = v.removeEventListener.bind(v, e, t, a), l.addEventListener("abort", i, { once: !0 }), i = l.removeEventListener.bind(l, "abort", i)), l = Vl(a), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: y,
          cleanup: i
        }), _(this._fragmentFiber.child, !1, aS, e, y, l);
      }
      this._eventListeners = c;
    }
  };
  function aS(e, t, a, l) {
    return J(e).addEventListener(t, a, l), !1;
  }
  mn.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = gy(l, e, t, a), t !== -1)) {
      var i = l[t];
      a = i.attachedListener;
      var c = i.cleanup;
      i = Vl(i.optionsOrUseCapture), _(this._fragmentFiber.child, !1, rS, e, a, i), l.splice(t, 1), c !== null && c();
    }
  };
  function rS(e, t, a, l) {
    return J(e).removeEventListener(t, a, l), !1;
  }
  function Vl(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? {
      capture: e.capture,
      passive: e.passive
    } : e;
  }
  function py(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function gy(e, t, a, l) {
    if (e.length === 0) return -1;
    l = py(l);
    for (var i = 0; i < e.length; i++) {
      var c = e[i];
      if (c.type === t && c.listener === a && py(c.optionsOrUseCapture) === l) return i;
    }
    return -1;
  }
  mn.prototype.dispatchEvent = function(e) {
    var t = N(this._fragmentFiber);
    if (t === null) return !0;
    t = J(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a) for (var i = 0; i < a.length; i++) {
        var c = a[i];
        l.addEventListener(c.type, c.attachedListener, Vl(c.optionsOrUseCapture));
      }
      if (t.appendChild(l), e = l.dispatchEvent(e), a) for (i = 0; i < a.length; i++) c = a[i], l.removeEventListener(c.type, c.attachedListener, Vl(c.optionsOrUseCapture));
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, mn.prototype.focus = function(e) {
    _(this._fragmentFiber.child, !0, _y, e, void 0, void 0);
  };
  function _y(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), yS(e, t));
  }
  mn.prototype.focusLast = function(e) {
    var t = [];
    _(this._fragmentFiber.child, !0, Yf, t, void 0, void 0);
    for (var a = t.length - 1; 0 <= a && !_y(t[a], e); a--) ;
  };
  function Yf(e, t) {
    return t.push(e), !1;
  }
  mn.prototype.blur = function() {
    var e = N(this._fragmentFiber);
    e !== null && (e = J(e), e = Qu(e).activeElement, e !== null && _(this._fragmentFiber.child, !1, lS, e, void 0, void 0));
  };
  function lS(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  mn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), _(this._fragmentFiber.child, !1, uS, e, void 0, void 0);
  };
  function uS(e, t) {
    return e.tag === 6 || (e = J(e), t.observe(e)), !1;
  }
  mn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), _(this._fragmentFiber.child, !1, iS, e, void 0, void 0);
      for (var a = t = 0; a < $n.length; a++) {
        var l = $n[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : $n[t++] = l;
      }
      $n.length = t;
    }
  };
  function iS(e, t) {
    return e.tag === 6 || (e = J(e), t.unobserve(e)), !1;
  }
  var $n = [], Gf = !1;
  function oS(e, t, a) {
    $n.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), Gf || (Gf = !0, pS(function() {
      Gf = !1;
      var l = $n;
      $n = [];
      for (var i = 0; i < l.length; i++) {
        var c = l[i];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  mn.prototype.getClientRects = function() {
    var e = [];
    return _(this._fragmentFiber.child, !1, cS, e, void 0, void 0), e;
  };
  function cS(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else e = J(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  mn.prototype.getRootNode = function(e) {
    var t = N(this._fragmentFiber);
    return t === null ? this : J(t).getRootNode(e);
  }, mn.prototype.compareDocumentPosition = function(e) {
    var t = N(this._fragmentFiber);
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    _(this._fragmentFiber.child, !1, Yf, a, void 0, void 0);
    var l = J(t);
    if (a.length === 0) {
      if (a = l, j(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
            t = t.return;
          }
          t = null;
        }
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var i = l = a.compareDocumentPosition(e);
      return a === e ? i = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = B(t)[1], a === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = J(a).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = J(a[0]), i = J(a[a.length - 1]);
    var c = j(this._fragmentFiber) ? t.parentElement : l;
    if (c == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), y = i.compareDocumentPosition(e), O = v & Node.DOCUMENT_POSITION_CONTAINED_BY || y & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return y = l && c && v & Node.DOCUMENT_POSITION_FOLLOWING && y & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || c && i === e || O || y ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !c && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || sS(t, this._fragmentFiber, a[0], a[a.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function sS(e, t, a, l, i) {
    var c = yr(i);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!c) e: {
        for (; c !== null; ) {
          if (c.tag === 7 && (c === t || c.alternate === t)) {
            a = !0;
            break e;
          }
          c = c.return;
        }
        a = !1;
      }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null) return c = i.ownerDocument, i === c || i === c.documentElement || i === c.body;
      e: {
        for (c = t, t = N(t); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== t && c.alternate !== t)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === a) && (t = be(a, c, K), t === null ? t = !1 : (_(t, !0, pe, c, a), c = ee, ee = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === l) && (t = be(l, c, K), t === null ? t = !1 : (_(t, !0, te, c, l), c = ee, L = ee = null, t = c !== null)), t) : !1;
  }
  function by(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
  }
  mn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    _(this._fragmentFiber.child, !1, Yf, t, void 0, void 0);
    var a = e !== !1;
    if (t.length === 0) {
      var l = B(this._fragmentFiber);
      if (l = a ? l[1] || l[0] || N(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = J(l), by(e, a);
        return;
      }
      if (l = J(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var i = t[l];
      i.tag === 6 ? (i = J(i), by(i, a)) : J(i).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function fS(e, t) {
    return e = J(e), Sy(e, t), !1;
  }
  function Sy(e, t) {
    e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
  }
  function Ey(e, t) {
    var a = t._eventListeners;
    if (a !== null) for (var l = 0; l < a.length; l++) {
      var i = a[l];
      e.addEventListener(i.type, i.attachedListener, Vl(i.optionsOrUseCapture));
    }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(c) {
      for (var v = 0, y = 0; y < $n.length; y++) {
        var O = $n[y];
        (O.fragmentInstance !== t || O.observer !== c || O.instance !== e) && ($n[v++] = O);
      }
      $n.length = v, c.observe(e);
    }), Sy(e, t));
  }
  function dS(e, t) {
    var a = t._eventListeners;
    if (a !== null) for (var l = 0; l < a.length; l++) {
      var i = a[l];
      e.removeEventListener(i.type, i.attachedListener, Vl(i.optionsOrUseCapture));
    }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(c) {
      typeof c.rootMargin == "string" ? oS(t, c, e) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Xf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Xf(a), Ai(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function vS(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var i = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (l) {
        if (!e[fu]) switch (t) {
          case "meta":
            if (!e.hasAttribute("itemprop")) break;
            return e;
          case "link":
            if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence")) break;
            if (c !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
            return e;
          case "style":
            if (e.hasAttribute("data-precedence")) break;
            return e;
          case "script":
            if (c = e.getAttribute("src"), (c !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
            return e;
          default:
            return e;
        }
      } else if (t === "input" && e.type === "hidden") {
        var c = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === c) return e;
      } else return e;
      if (e = Tn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function mS(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Tn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Oy(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Tn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Qf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ff(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function hS(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function Tn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Kf = null;
  function zy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return Tn(e.nextSibling);
          t--;
        } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Ay(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function yS(e, t) {
    function a() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function pS(e) {
    sy(function() {
      sy(function(t) {
        return e(t);
      });
    });
  }
  function Ty(e, t, a) {
    switch (t = Qu(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(s(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(s(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function Ny(e, t, a) {
    for (var l in a) {
      var i = a[l];
      a.hasOwnProperty(l) && i != null && Ke(e, t, l, null, X1, i);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Gn && (e.onclick = null), Ai(e);
  }
  function Jf(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    Ai(e);
  }
  var Nn = /* @__PURE__ */ new Map(), Cy = /* @__PURE__ */ new Set();
  function Fu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ea = Ee.d;
  Ee.d = {
    f: gS,
    r: _S,
    D: bS,
    C: SS,
    L: ES,
    m: OS,
    X: AS,
    S: zS,
    M: TS
  };
  function gS() {
    var e = Ea.f(), t = Ro();
    return e || t;
  }
  function _S(e) {
    var t = tl(e);
    t !== null && t.tag === 5 && t.type === "form" ? Rh(t) : Ea.r(e);
  }
  var Zl = typeof document > "u" ? null : document;
  function Ry(e, t, a) {
    var l = Zl;
    if (l && typeof t == "string" && t) {
      var i = _n(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), Cy.has(i) || (Cy.add(i), e = {
        rel: e,
        crossOrigin: a,
        href: t
      }, l.querySelector(i) === null && (t = l.createElement("link"), Zt(t, "link", e), At(t), l.head.appendChild(t)));
    }
  }
  function bS(e) {
    Ea.D(e), Ry("dns-prefetch", e, null);
  }
  function SS(e, t) {
    Ea.C(e, t), Ry("preconnect", e, t);
  }
  function ES(e, t, a) {
    Ea.L(e, t, a);
    var l = Zl;
    if (l && e && t) {
      var i = 'link[rel="preload"][as="' + _n(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + _n(a.imageSrcSet) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + _n(a.imageSizes) + '"]')) : i += '[href="' + _n(e) + '"]';
      var c = i;
      switch (t) {
        case "style":
          c = Bl(e);
          break;
        case "script":
          c = Hl(e);
      }
      if (!(Nn.has(c) || (e = ve({
        rel: "preload",
        href: t === "image" && a && a.imageSrcSet ? void 0 : e,
        as: t
      }, a), Nn.set(c, e), l.querySelector(i) !== null || t === "style" && l.querySelector(Ku(c)) || t === "script" && l.querySelector(Ju(c))))) {
        var v = l.createElement("link");
        Zt(v, "link", e), t === "style" && (v[zi] = !0, v.onload = v.onerror = function() {
          Lv(v);
        }), At(v), l.head.appendChild(v);
      }
    }
  }
  function OS(e, t) {
    Ea.m(e, t);
    var a = Zl;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + _n(l) + '"][href="' + _n(e) + '"]', c = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Hl(e);
      }
      if (!Nn.has(c) && (e = ve({
        rel: "modulepreload",
        href: e
      }, t), Nn.set(c, e), a.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ju(c))) return;
        }
        l = a.createElement("link"), Zt(l, "link", e), At(l), a.head.appendChild(l);
      }
    }
  }
  function zS(e, t, a) {
    Ea.S(e, t, a);
    var l = Zl;
    if (l && e) {
      var i = nl(l).hoistableStyles, c = Bl(e);
      t = t || "default";
      var v = i.get(c);
      if (!v) {
        var y = {
          loading: 0,
          preload: null
        };
        if (v = l.querySelector(Ku(c))) y.loading = 5;
        else {
          e = ve({
            rel: "stylesheet",
            href: e,
            "data-precedence": t
          }, a), (a = Nn.get(c)) && If(e, a);
          var O = v = l.createElement("link");
          At(O), Zt(O, "link", e), O._p = new Promise(function(D, U) {
            O.onload = D, O.onerror = U;
          }), O.addEventListener("load", function() {
            y.loading |= 1;
          }), O.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, Vo(v, t, l);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: y
        }, i.set(c, v);
      }
    }
  }
  function AS(e, t) {
    Ea.X(e, t);
    var a = Zl;
    if (a && e) {
      var l = nl(a).hoistableScripts, i = Hl(e), c = l.get(i);
      c || (c = a.querySelector(Ju(i)), c || (e = ve({
        src: e,
        async: !0
      }, t), (t = Nn.get(i)) && Pf(e, t), c = a.createElement("script"), At(c), Zt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, l.set(i, c));
    }
  }
  function TS(e, t) {
    Ea.M(e, t);
    var a = Zl;
    if (a && e) {
      var l = nl(a).hoistableScripts, i = Hl(e), c = l.get(i);
      c || (c = a.querySelector(Ju(i)), c || (e = ve({
        src: e,
        async: !0,
        type: "module"
      }, t), (t = Nn.get(i)) && Pf(e, t), c = a.createElement("script"), At(c), Zt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, l.set(i, c));
    }
  }
  function wy(e, t, a, l) {
    var i = (i = Jt.current) ? Fu(i) : null;
    if (!i) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Bl(a.href), t = nl(i).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : {
          type: "void",
          instance: null,
          count: 0,
          state: null
        };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Bl(a.href);
          var c = nl(i).hoistableStyles, v = c.get(e);
          if (v || (i = i.ownerDocument || i, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: {
              loading: 0,
              preload: null
            }
          }, c.set(e, v), (c = i.querySelector(Ku(e))) ? c._p || (v.instance = c, v.state.loading = 5) : (c = Nn.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Nn.set(e, c)), NS(i, e, c, v.state))), t && l === null) throw Error(s(528, ""));
          return v;
        }
        if (t && l !== null) throw Error(s(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = Hl(a), t = nl(i).hoistableScripts, l = t.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : {
          type: "void",
          instance: null,
          count: 0,
          state: null
        };
      default:
        throw Error(s(444, e));
    }
  }
  function Bl(e) {
    return 'href="' + _n(e) + '"';
  }
  function Ku(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Dy(e) {
    return ve({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function NS(e, t, a, l) {
    if (t = e.querySelector('link[rel="preload"][as="style"][' + t + "]")) {
      if (t[zi] !== !0) {
        l.loading = 1;
        return;
      }
    } else t = e.createElement("link"), t[zi] = !0, t.onload = t.onerror = Lv.bind(null, t), Zt(t, "link", a), At(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Hl(e) {
    return '[src="' + _n(e) + '"]';
  }
  function Ju(e) {
    return "script[async]" + e;
  }
  function xy(e, t, a) {
    if (t.count++, t.instance === null) switch (t.type) {
      case "style":
        var l = e.querySelector('style[data-href~="' + _n(a.href) + '"]');
        if (l) return t.instance = l, At(l), l;
        var i = ve({}, a, {
          "data-href": a.href,
          "data-precedence": a.precedence,
          href: null,
          precedence: null
        });
        return l = (e.ownerDocument || e).createElement("style"), At(l), Zt(l, "style", i), Vo(l, a.precedence, e), t.instance = l;
      case "stylesheet":
        i = Bl(a.href);
        var c = e.querySelector(Ku(i));
        if (c) return t.state.loading |= 4, t.instance = c, At(c), c;
        l = Dy(a), (i = Nn.get(i)) && If(l, i), c = (e.ownerDocument || e).createElement("link"), At(c);
        var v = c;
        return v._p = new Promise(function(y, O) {
          v.onload = y, v.onerror = O;
        }), Zt(c, "link", l), t.state.loading |= 4, Vo(c, a.precedence, e), t.instance = c;
      case "script":
        return c = Hl(a.src), (i = e.querySelector(Ju(c))) ? (t.instance = i, At(i), i) : (l = a, (i = Nn.get(c)) && (l = ve({}, a), Pf(l, i)), e = e.ownerDocument || e, i = e.createElement("script"), At(i), Zt(i, "link", l), e.head.appendChild(i), t.instance = i);
      case "void":
        return null;
      default:
        throw Error(s(443, t.type));
    }
    else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Vo(l, a.precedence, e));
    return t.instance;
  }
  function Vo(e, t, a) {
    for (var l = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = l.length ? l[l.length - 1] : null, c = i, v = 0; v < l.length; v++) {
      var y = l[v];
      if (y.dataset.precedence === t) c = y;
      else if (c !== i) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function If(e, t) {
    e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
  }
  function Pf(e, t) {
    e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
  }
  var Zo = null;
  function My(e, t, a) {
    if (Zo === null) {
      var l = /* @__PURE__ */ new Map(), i = Zo = /* @__PURE__ */ new Map();
      i.set(a, l);
    } else i = Zo, l = i.get(a), l || (l = /* @__PURE__ */ new Map(), i.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), i = 0; i < a.length; i++) {
      var c = a[i];
      if (!(c[fu] || c[xt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = c.getAttribute(t) || "";
        v = e + v;
        var y = l.get(v);
        y ? y.push(c) : l.set(v, [c]);
      }
    }
    return l;
  }
  function Wf(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(a, t === "title" ? e.querySelector("head > title") : null);
  }
  function CS(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
    }
    return !1;
  }
  function jy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Uy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Vy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Zy(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Vy(t), e.suspenseyImages.push(t)), e = DS.bind(e), t.decode().then(e, e));
  }
  function RS(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = Bl(l.href), c = t.querySelector(Ku(i));
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Iu.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = c, At(c);
          return;
        }
        c = t.ownerDocument || t, l = Dy(l), (i = Nn.get(i)) && If(l, i), c = c.createElement("link"), At(c);
        var v = c;
        v._p = new Promise(function(y, O) {
          v.onload = y, v.onerror = O;
        }), Zt(c, "link", l), a.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Iu.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Bo = 0;
  function wS(e, t) {
    return e.stylesheets && e.count === 0 && $o(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && $o(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Bo === 0 && (Bo = 62500 * F1());
      var i = setTimeout(function() {
        if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $o(e, e.stylesheets), e.unsuspend)) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, (e.imgBytes > Bo ? 50 : 800) + t);
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function By(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) $o(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Iu() {
    this.count--, By(this);
  }
  function DS() {
    this.imgCount--, By(this);
  }
  var Ho = null;
  function $o(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ho = /* @__PURE__ */ new Map(), t.forEach(xS, e), Ho = null, Iu.call(e));
  }
  function xS(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Ho.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Ho.set(e, a);
        for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), c = 0; c < i.length; c++) {
          var v = i[c];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (a.set(v.dataset.precedence, v), l = v);
        }
        l && a.set(null, l);
      }
      i = t.instance, v = i.getAttribute("data-precedence"), c = a.get(v) || l, c === l && a.set(null, i), a.set(v, i), this.count++, l = Iu.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), c ? c.parentNode.insertBefore(i, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var $l = {
    $$typeof: Y,
    Provider: null,
    Consumer: null,
    _currentValue: jn,
    _currentValue2: jn,
    _threadCount: 0
  };
  function MS(e, t, a, l, i, c, v, y, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wr(0), this.hiddenUpdates = Wr(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = c, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Hy(e, t, a, l, i, c, v, y, O, D, U, $) {
    return e = new MS(e, t, a, v, O, D, U, $, y), t = 1, c === !0 && (t |= 24), c = Pt(3, null, null, t), e.current = c, c.stateNode = e, t = vs(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, ps(c), e;
  }
  function $y(e) {
    return e ? (e = dl, e) : dl;
  }
  function Ly(e, t, a, l, i, c) {
    i = $y(i), l.context === null ? l.context = i : l.pendingContext = i, l = $a(t), l.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (l.callback = c), a = La(e, l, t), a !== null && (nn(a, e, t), Cu(a, e, t));
  }
  function qy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function ed(e, t) {
    qy(e, t), (e = e.alternate) && qy(e, t);
  }
  function ky(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = br(e, 67108864);
      t !== null && nn(t, e, 67108864), ed(e, 67108864);
    }
  }
  function Yy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = vn();
      t = Mc(t);
      var a = br(e, t);
      a !== null && nn(a, e, t), ed(e, t);
    }
  }
  var Ll = !0;
  function jS(e, t, a, l) {
    var i = ue.T;
    ue.T = null;
    var c = Ee.p;
    try {
      Ee.p = 2, td(e, t, a, l);
    } finally {
      Ee.p = c, ue.T = i;
    }
  }
  function US(e, t, a, l) {
    var i = ue.T;
    ue.T = null;
    var c = Ee.p;
    try {
      Ee.p = 8, td(e, t, a, l);
    } finally {
      Ee.p = c, ue.T = i;
    }
  }
  function td(e, t, a, l) {
    if (Ll) {
      var i = nd(l);
      if (i === null) Vf(e, t, l, Lo, a), Xy(e, l);
      else if (ZS(i, e, t, a, l)) l.stopPropagation();
      else if (Xy(e, l), t & 4 && -1 < VS.indexOf(e)) {
        for (; i !== null; ) {
          var c = tl(i);
          if (c !== null) switch (c.tag) {
            case 3:
              if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                var v = gt(c.pendingLanes);
                if (v !== 0) {
                  var y = c;
                  for (y.pendingLanes |= 2, y.entangledLanes |= 2; v; ) {
                    var O = 1 << 31 - G(v);
                    y.entanglements[1] |= O, v &= ~O;
                  }
                  ta(c), (Ye & 6) === 0 && (To = qt() + 500, Yu(0, !1));
                }
              }
              break;
            case 31:
            case 13:
              y = br(c, 2), y !== null && nn(y, c, 2), Ro(), ed(c, 2);
          }
          if (c = nd(l), c === null && Vf(e, t, l, Lo, a), c === i) break;
          i = c;
        }
        i !== null && l.stopPropagation();
      } else Vf(e, t, l, null, a);
    }
  }
  function nd(e) {
    return e = $c(e), ad(e);
  }
  var Lo = null;
  function ad(e) {
    if (Lo = null, e = yr(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Lo = e, null;
  }
  function Gy(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (wc()) {
          case Dc:
            return 2;
          case xc:
            return 8;
          case vr:
          case g:
            return 32;
          case z:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var rd = !1, Wa = null, er = null, tr = null, Pu = /* @__PURE__ */ new Map(), Wu = /* @__PURE__ */ new Map(), nr = [], VS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function Xy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Wa = null;
        break;
      case "dragenter":
      case "dragleave":
        er = null;
        break;
      case "mouseover":
      case "mouseout":
        tr = null;
        break;
      case "pointerover":
      case "pointerout":
        Pu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Wu.delete(t.pointerId);
    }
  }
  function ei(e, t, a, l, i, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: c,
      targetContainers: [i]
    }, t !== null && (t = tl(t), t !== null && ky(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function ZS(e, t, a, l, i) {
    switch (t) {
      case "focusin":
        return Wa = ei(Wa, e, t, a, l, i), !0;
      case "dragenter":
        return er = ei(er, e, t, a, l, i), !0;
      case "mouseover":
        return tr = ei(tr, e, t, a, l, i), !0;
      case "pointerover":
        var c = i.pointerId;
        return Pu.set(c, ei(Pu.get(c) || null, e, t, a, l, i)), !0;
      case "gotpointercapture":
        return c = i.pointerId, Wu.set(c, ei(Wu.get(c) || null, e, t, a, l, i)), !0;
    }
    return !1;
  }
  function Qy(e) {
    var t = yr(e.target);
    if (t !== null) {
      var a = d(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Bv(e.priority, function() {
              Yy(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(a), t !== null) {
            e.blockedOn = t, Bv(e.priority, function() {
              Yy(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function qo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = nd(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(a.type, a);
        Hc = l, a.target.dispatchEvent(l), Hc = null;
      } else return t = tl(a), t !== null && ky(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Fy(e, t, a) {
    qo(e) && a.delete(t);
  }
  function BS() {
    rd = !1, Wa !== null && qo(Wa) && (Wa = null), er !== null && qo(er) && (er = null), tr !== null && qo(tr) && (tr = null), Pu.forEach(Fy), Wu.forEach(Fy);
  }
  function ko(e, t) {
    e.blockedOn === t && (e.blockedOn = null, rd || (rd = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, BS)));
  }
  var Yo = null;
  function Ky(e) {
    Yo !== e && (Yo = e, r.unstable_scheduleCallback(r.unstable_NormalPriority, function() {
      Yo === e && (Yo = null);
      for (var t = 0; t < e.length; t += 3) {
        var a = e[t], l = e[t + 1], i = e[t + 2];
        if (typeof l != "function") {
          if (ad(l || a) === null) continue;
          break;
        }
        var c = tl(a);
        c !== null && (e.splice(t, 3), t -= 3, Bs(c, {
          pending: !0,
          data: i,
          method: a.method,
          action: l
        }, l, i));
      }
    }));
  }
  function ql(e) {
    function t(O) {
      return ko(O, e);
    }
    Wa !== null && ko(Wa, e), er !== null && ko(er, e), tr !== null && ko(tr, e), Pu.forEach(t), Wu.forEach(t);
    for (var a = 0; a < nr.length; a++) {
      var l = nr[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < nr.length && (a = nr[0], a.blockedOn === null); ) Qy(a), a.blockedOn === null && nr.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null) for (l = 0; l < a.length; l += 3) {
      var i = a[l], c = a[l + 1], v = i[It] || null;
      if (typeof c == "function") v || Ky(a);
      else if (v) {
        var y = null;
        if (c && c.hasAttribute("formAction")) {
          if (i = c, v = c[It] || null) y = v.formAction;
          else if (ad(i) !== null) continue;
        } else y = v.action;
        typeof y == "function" ? a[l + 1] = y : (a.splice(l, 3), l -= 3), Ky(a);
      }
    }
  }
  function Jy() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(v) {
            return i = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function ld(e) {
    this._internalRoot = e;
  }
  Go.prototype.render = ld.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Ly(t.current, vn(), e, t, null, null);
  }, Go.prototype.unmount = ld.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ly(e.current, 2, null, e, null, null), Ro(), t[el] = null;
    }
  };
  function Go(e) {
    this._internalRoot = e;
  }
  Go.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Zv();
      e = {
        blockedOn: null,
        target: e,
        priority: t
      };
      for (var a = 0; a < nr.length && t !== 0 && t < nr[a].priority; a++) ;
      nr.splice(a, 0, e), a === 0 && Qy(e);
    }
  };
  var Iy = u.version;
  if (Iy !== "19.3.1") throw Error(s(527, Iy, "19.3.1"));
  Ee.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = b(t), e = e !== null ? S(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var HS = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ue,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xo.isDisabled && Xo.supportsFiber) try {
      Z = Xo.inject(HS), Q = Xo;
    } catch {
    }
  }
  n.createRoot = function(e, t) {
    if (!f(e)) throw Error(s(299));
    var a = !1, l = "", i = Hh, c = $h, v = Lh;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (v = t.onRecoverableError)), t = Hy(e, 1, !1, null, null, a, l, null, i, c, v, Jy), e[el] = t.current, Uf(e), new ld(t);
  }, n.hydrateRoot = function(e, t, a) {
    if (!f(e)) throw Error(s(299));
    var l = !1, i = "", c = Hh, v = $h, y = Lh, O = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (v = a.onCaughtError), a.onRecoverableError !== void 0 && (y = a.onRecoverableError), a.formState !== void 0 && (O = a.formState)), t = Hy(e, 1, !0, t, a ?? null, l, i, O, c, v, y, Jy), t.context = $y(null), a = t.current, l = vn(), l = Mc(l), i = $a(l), i.callback = null, La(a, i, l), a = l, t.current.lanes = a, su(t, a), ta(t), e[el] = t.current, Uf(e), new Go(t);
  }, n.version = "19.3.1";
})), lE = /* @__PURE__ */ Ln(((n, r) => {
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (o) {
        console.error(o);
      }
  }
  u(), r.exports = rE();
})), E = /* @__PURE__ */ hc(yc(), 1), uE = /* @__PURE__ */ hc(lE(), 1), iE = Object.defineProperty, Kd = (n, r) => iE(n, "name", {
  value: r,
  configurable: !0
});
function zd(n, r) {
  if (typeof n == "function") return n(r);
  n != null && (n.current = r);
}
Kd(zd, "setRef");
function Jd(...n) {
  return (r) => {
    let u = !1;
    const o = n.map((s) => {
      const f = zd(s, r);
      return !u && typeof f == "function" && (u = !0), f;
    });
    if (u) return () => {
      for (let s = 0; s < o.length; s++) {
        const f = o[s];
        typeof f == "function" ? f() : zd(n[s], null);
      }
    };
  };
}
Kd(Jd, "composeRefs");
function pc(...n) {
  return E.useCallback(Jd(...n), n);
}
Kd(pc, "useComposedRefs");
var oE = Object.defineProperty, gn = (n, r) => oE(n, "name", {
  value: r,
  configurable: !0
});
// @__NO_SIDE_EFFECTS__
function Id(n) {
  const r = E.forwardRef((u, o) => {
    let { children: s, ...f } = u, d = null, m = !1;
    const h = [];
    s = yg(s), E.Children.forEach(s, (_) => {
      if (mg(_)) {
        m = !0;
        const N = _;
        let j = "child" in N.props ? N.props.child : N.props.children;
        for (; Pd(j) && typeof lc == "function"; ) j = lc(j._payload);
        d = sE(N, j), h.push(d?.props?.children);
      } else h.push(_);
    }), d ? d = E.cloneElement(d, void 0, h) : !m && E.Children.count(s) === 1 && E.isValidElement(s) && (d = s);
    const p = d ? vg(d) : void 0, b = pc(o, p);
    if (!d) {
      if (s || s === 0) throw new Error(m ? vE(n) : dE(n));
      return s;
    }
    const S = dg(f, d.props ?? {});
    return d.type !== E.Fragment && (S.ref = o ? b : p), E.cloneElement(d, S);
  });
  return r.displayName = `${n}.Slot`, r;
}
gn(Id, "createSlot");
var Pl = /* @__PURE__ */ Id("Slot"), fg = /* @__PURE__ */ Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function cE(n) {
  const r = /* @__PURE__ */ gn((u) => "child" in u ? u.children(u.child) : u.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = fg, r;
}
gn(cE, "createSlottable");
var sE = /* @__PURE__ */ gn((n, r) => "child" in n.props ? E.isValidElement(r) ? E.cloneElement(r, void 0, n.props.children(r.props.children)) : null : E.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function dg(n, r) {
  const u = { ...r };
  for (const o in r) {
    const s = n[o], f = r[o];
    /^on[A-Z]/.test(o) ? s && f ? u[o] = (...d) => {
      const m = f(...d);
      return s(...d), m;
    } : s && (u[o] = s) : o === "style" ? u[o] = {
      ...s,
      ...f
    } : o === "className" ? u[o] = [s, f].filter(Boolean).join(" ") : o === "aria-describedby" && (u[o] = pg(f, s));
  }
  return {
    ...n,
    ...u
  };
}
gn(dg, "mergeProps");
function vg(n) {
  let r = Object.getOwnPropertyDescriptor(n.props, "ref")?.get, u = r && "isReactWarning" in r && r.isReactWarning;
  return u ? n.ref : (r = Object.getOwnPropertyDescriptor(n, "ref")?.get, u = r && "isReactWarning" in r && r.isReactWarning, u ? n.props.ref : n.props.ref || n.ref);
}
gn(vg, "getElementRef");
function mg(n) {
  return E.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === fg;
}
gn(mg, "isSlottable");
var fE = /* @__PURE__ */ Symbol.for("react.lazy");
function Pd(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === fE && "_payload" in n && hg(n._payload);
}
gn(Pd, "isLazyComponent");
function hg(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
gn(hg, "isPromiseLike");
function yg(n) {
  let r = n;
  for (; Pd(r) && typeof lc == "function"; ) r = lc(r._payload);
  return r;
}
gn(yg, "useUnwrappedLazy");
function pg(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const u of n)
    if (typeof u == "string")
      for (const o of String(u).trim().split(/\s+/)) o && r.add(o);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
gn(pg, "concatAriaDescribedby");
var dE = /* @__PURE__ */ gn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), vE = /* @__PURE__ */ gn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), lc = E[" use ".trim().toString()], mE = /* @__PURE__ */ Ln(((n) => {
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), u = /* @__PURE__ */ Symbol.for("react.fragment");
  function o(s, f, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), f.key !== void 0 && (m = "" + f.key), "key" in f) {
      d = {};
      for (var h in f) h !== "key" && (d[h] = f[h]);
    } else d = f;
    return f = d.ref, {
      $$typeof: r,
      type: s,
      key: m,
      ref: f !== void 0 ? f : null,
      props: d
    };
  }
  n.Fragment = u, n.jsx = o, n.jsxs = o;
})), hE = /* @__PURE__ */ Ln(((n, r) => {
  r.exports = mE();
})), yE = /* @__PURE__ */ hc(sg(), 1), q = hE(), pE = Object.defineProperty, gE = (n, r) => pE(n, "name", {
  value: r,
  configurable: !0
}), gc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
].reduce((n, r) => {
  const u = /* @__PURE__ */ Id(`Primitive.${r}`), o = E.forwardRef((s, f) => {
    const { asChild: d, ...m } = s, h = d ? u : r;
    return typeof window < "u" && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = !0), /* @__PURE__ */ (0, q.jsx)(h, {
      ...m,
      ref: f
    });
  });
  return o.displayName = `Primitive.${r}`, {
    ...n,
    [r]: o
  };
}, {});
function _E(n, r) {
  n && yE.flushSync(() => n.dispatchEvent(r));
}
gE(_E, "dispatchDiscreteCustomEvent");
var bE = Object.defineProperty, SE = (n, r) => bE(n, "name", {
  value: r,
  configurable: !0
}), EE = Object.freeze({
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), OE = /* @__PURE__ */ E.forwardRef(/* @__PURE__ */ SE(function(r, u) {
  return /* @__PURE__ */ (0, q.jsx)(gc.span, {
    ...r,
    ref: u,
    style: {
      ...EE,
      ...r.style
    }
  });
}, "VisuallyHidden")), zE = Object.defineProperty, Cn = (n, r) => zE(n, "name", {
  value: r,
  configurable: !0
});
// @__NO_SIDE_EFFECTS__
function AE(n, r) {
  const u = E.createContext(r);
  u.displayName = n + "Context";
  const o = /* @__PURE__ */ Cn((f) => {
    const { children: d, ...m } = f, h = E.useMemo(() => m, Object.values(m));
    return /* @__PURE__ */ (0, q.jsx)(u.Provider, {
      value: h,
      children: d
    });
  }, "Provider");
  o.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: m = !1 } = d, h = E.useContext(u);
    if (h) return h;
    if (r !== void 0) return r;
    if (!m)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return Cn(s, "useContext"), [o, s];
}
Cn(AE, "createContext");
// @__NO_SIDE_EFFECTS__
function _c(n, r = []) {
  let u = [];
  function o(f, d) {
    const m = E.createContext(d);
    m.displayName = f + "Context";
    const h = u.length;
    u = [...u, d];
    const p = /* @__PURE__ */ Cn((S) => {
      const { scope: _, children: N, ...j } = S, B = _?.[n]?.[h] || m, P = E.useMemo(() => j, Object.values(j));
      return /* @__PURE__ */ (0, q.jsx)(B.Provider, {
        value: P,
        children: N
      });
    }, "Provider");
    p.displayName = f + "Provider";
    function b(S, _, N = {}) {
      const { optional: j = !1 } = N, B = _?.[n]?.[h] || m, P = E.useContext(B);
      if (P) return P;
      if (d !== void 0) return d;
      if (!j)
        throw new Error(`\`${S}\` must be used within \`${f}\``);
    }
    return Cn(b, "useContext"), [p, b];
  }
  Cn(o, "createContext");
  const s = /* @__PURE__ */ Cn(() => {
    const f = u.map((d) => E.createContext(d));
    return /* @__PURE__ */ Cn(function(m) {
      const h = m?.[n] || f;
      return E.useMemo(() => ({ [`__scope${n}`]: {
        ...m,
        [n]: h
      } }), [m, h]);
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [o, gg(s, ...r)];
}
Cn(_c, "createContextScope");
function gg(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const u = /* @__PURE__ */ Cn(() => {
    const o = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Cn(function(f) {
      const d = o.reduce((m, { useScope: h, scopeName: p }) => {
        const b = h(f)[`__scope${p}`];
        return {
          ...m,
          ...b
        };
      }, {});
      return E.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return u.scopeName = r.scopeName, u;
}
Cn(gg, "composeContextScopes");
var si = globalThis?.document ? E.useLayoutEffect : () => {
}, TE = Object.defineProperty, Wl = (n, r) => TE(n, "name", {
  value: r,
  configurable: !0
}), _g = !!(typeof window < "u" && window.document && window.document.createElement);
function uc(n, r, { checkForDefaultPrevented: u = !0 } = {}) {
  return /* @__PURE__ */ Wl(function(s) {
    if (n?.(s), u === !1 || !s || !s.defaultPrevented) return r?.(s);
  }, "handleEvent");
}
Wl(uc, "composeEventHandlers");
function NE(n) {
  if (!_g) throw new Error("Cannot access window outside of the DOM");
  return n?.ownerDocument?.defaultView ?? window;
}
Wl(NE, "getOwnerWindow");
function Ad(n) {
  if (!_g) throw new Error("Cannot access document outside of the DOM");
  return n?.ownerDocument ?? document;
}
Wl(Ad, "getOwnerDocument");
function bg(n, r = !1) {
  const { activeElement: u } = Ad(n);
  if (!u?.nodeName) return null;
  if (Sg(u) && u.contentDocument) return bg(u.contentDocument.body, r);
  if (r) {
    const o = u.getAttribute("aria-activedescendant");
    if (o) {
      const s = Ad(u).getElementById(o);
      if (s) return s;
    }
  }
  return u;
}
Wl(bg, "getActiveElement");
function Sg(n) {
  return n.tagName === "IFRAME";
}
Wl(Sg, "isFrame");
var CE = Object.defineProperty, RE = (n, r) => CE(n, "name", {
  value: r,
  configurable: !0
}), Wy = E[" useEffectEvent ".trim().toString()], ep = E[" useInsertionEffect ".trim().toString()];
function Eg(n) {
  if (typeof Wy == "function") return Wy(n);
  const r = E.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof ep == "function" ? ep(() => {
    r.current = n;
  }) : si(() => {
    r.current = n;
  }), E.useMemo(() => ((...u) => r.current?.(...u)), []);
}
RE(Eg, "useEffectEvent");
var wE = Object.defineProperty, hi = (n, r) => wE(n, "name", {
  value: r,
  configurable: !0
}), DE = E[" useInsertionEffect ".trim().toString()] || si;
function Wd({ prop: n, defaultProp: r, onChange: u = /* @__PURE__ */ hi(() => {
}, "onChange"), caller: o }) {
  const [s, f, d] = Og({
    defaultProp: r,
    onChange: u
  }), m = n !== void 0;
  return [m ? n : s, E.useCallback((p) => {
    if (m) {
      const b = zg(p) ? p(n) : p;
      b !== n && d.current?.(b);
    } else f(p);
  }, [
    m,
    n,
    f,
    d
  ])];
}
hi(Wd, "useControllableState");
function Og({ defaultProp: n, onChange: r }) {
  const [u, o] = E.useState(n), s = E.useRef(u), f = E.useRef(r);
  return DE(() => {
    f.current = r;
  }, [r]), E.useEffect(() => {
    s.current !== u && (f.current?.(u), s.current = u);
  }, [u, s]), [
    u,
    o,
    f
  ];
}
hi(Og, "useUncontrolledState");
function zg(n) {
  return typeof n == "function";
}
hi(zg, "isFunction");
var tp = /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
function xE(n, r, u, o) {
  const { prop: s, defaultProp: f, onChange: d, caller: m } = r, h = s !== void 0, p = Eg(d), b = [{
    ...u,
    state: f
  }];
  o && b.push(o);
  const [S, _] = E.useReducer((P, J) => {
    if (J.type === tp) return {
      ...P,
      state: J.state
    };
    const ee = n(P, J);
    return h && !Object.is(ee.state, P.state) && p(ee.state), ee;
  }, ...b), N = S.state, j = E.useRef(N);
  E.useEffect(() => {
    j.current !== N && (j.current = N, h || p(N));
  }, [
    N,
    j,
    h
  ]);
  const B = E.useMemo(() => s !== void 0 ? {
    ...S,
    state: s
  } : S, [S, s]);
  return E.useEffect(() => {
    h && !Object.is(s, S.state) && _({
      type: tp,
      state: s
    });
  }, [
    s,
    S.state,
    h
  ]), [B, _];
}
hi(xE, "useControllableStateReducer");
var ME = Object.defineProperty, Ta = (n, r) => ME(n, "name", {
  value: r,
  configurable: !0
});
function Ag(n, r) {
  return E.useReducer((u, o) => r[u][o] ?? u, n);
}
Ta(Ag, "useStateMachine");
var jE = /* @__PURE__ */ Ta((n) => {
  const { present: r, children: u } = n, o = Tg(r), s = typeof u == "function" ? u({ present: o.isPresent }) : E.Children.only(u), f = Ng(o.ref, Cg(s));
  return typeof u == "function" || o.isPresent ? E.cloneElement(s, { ref: f }) : null;
}, "Presence");
function Tg(n) {
  const [r, u] = E.useState(), o = E.useRef(null), s = E.useRef(n), f = E.useRef("none"), d = E.useRef(void 0), [m, h] = Ag(n ? "mounted" : "unmounted", {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  });
  return E.useEffect(() => {
    m === "mounted" ? (f.current = d.current ?? Xl(o.current), d.current = void 0) : f.current = "none";
  }, [m]), si(() => {
    const p = o.current, b = s.current;
    if (b !== n) {
      const S = f.current, _ = Xl(p);
      n ? (d.current = _, h("MOUNT")) : _ === "none" || p?.display === "none" ? h("UNMOUNT") : h(b && S !== _ ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, h]), si(() => {
    if (r) {
      let p;
      const b = r.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Ta((N) => {
        const j = Xl(o.current).includes(CSS.escape(N.animationName));
        if (N.target === r && j && (h("ANIMATION_END"), !s.current)) {
          const B = r.style.animationFillMode;
          r.style.animationFillMode = "forwards", p = b.setTimeout(() => {
            r.style.animationFillMode === "forwards" && (r.style.animationFillMode = B);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Ta((N) => {
        N.target === r && (f.current = Xl(o.current));
      }, "handleAnimationStart");
      return r.addEventListener("animationstart", _), r.addEventListener("animationcancel", S), r.addEventListener("animationend", S), () => {
        b.clearTimeout(p), r.removeEventListener("animationstart", _), r.removeEventListener("animationcancel", S), r.removeEventListener("animationend", S);
      };
    } else h("ANIMATION_END");
  }, [r, h]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: E.useCallback((p) => {
      if (p) {
        const b = getComputedStyle(p);
        o.current = b, d.current = Xl(b);
      } else o.current = null;
      u(p);
    }, [])
  };
}
Ta(Tg, "usePresence");
function Td(n, r) {
  if (typeof n == "function") return n(r);
  n != null && (n.current = r);
}
Ta(Td, "setRef");
function Ng(...n) {
  const r = E.useRef(n);
  return r.current = n, E.useCallback((u) => {
    const o = r.current;
    let s = !1;
    const f = o.map((d) => {
      const m = Td(d, u);
      return !s && typeof m == "function" && (s = !0), m;
    });
    if (s) return () => {
      for (let d = 0; d < f.length; d++) {
        const m = f[d];
        typeof m == "function" ? m() : Td(o[d], null);
      }
    };
  }, []);
}
Ta(Ng, "useStableComposedRefs");
function Xl(n) {
  return n?.animationName || "none";
}
Ta(Xl, "getAnimationName");
function Cg(n) {
  let r = Object.getOwnPropertyDescriptor(n.props, "ref")?.get, u = r && "isReactWarning" in r && r.isReactWarning;
  return u ? n.ref : (r = Object.getOwnPropertyDescriptor(n, "ref")?.get, u = r && "isReactWarning" in r && r.isReactWarning, u ? n.props.ref : n.props.ref || n.ref);
}
Ta(Cg, "getElementRef");
var UE = Object.defineProperty, Rg = (n, r) => UE(n, "name", {
  value: r,
  configurable: !0
}), VE = {
  LTR: "ltr",
  RTL: "rtl"
}, wg = E.createContext(void 0), ZE = /* @__PURE__ */ Rg((n) => {
  const { dir: r, children: u } = n;
  return /* @__PURE__ */ (0, q.jsx)(wg.Provider, {
    value: r,
    children: u
  });
}, "DirectionProvider");
function BE(n) {
  const r = E.useContext(wg);
  return n || r || VE.LTR;
}
Rg(BE, "useDirection");
var HE = Object.defineProperty, $E = (n, r) => HE(n, "name", {
  value: r,
  configurable: !0
});
function Dg(n) {
  const [r, u] = E.useState(void 0);
  return si(() => {
    if (n) {
      u({
        width: n.offsetWidth,
        height: n.offsetHeight
      });
      let o = 0;
      const s = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length) return;
        const d = f[0];
        window.cancelAnimationFrame(o), o = window.requestAnimationFrame(() => {
          let m, h;
          if ("borderBoxSize" in d) {
            const p = d.borderBoxSize, b = Array.isArray(p) ? p[0] : p;
            m = b.inlineSize, h = b.blockSize;
          } else
            m = n.offsetWidth, h = n.offsetHeight;
          u({
            width: m,
            height: h
          });
        });
      });
      return s.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(o), s.unobserve(n);
      };
    } else u(void 0);
  }, [n]), r;
}
$E(Dg, "useSize");
var LE = Object.defineProperty, Na = (n, r) => LE(n, "name", {
  value: r,
  configurable: !0
}), ev = "Checkbox", [qE, S3] = /* @__PURE__ */ _c(ev), [kE, tv] = qE(ev);
function xg(n) {
  const { __scopeCheckbox: r, checked: u, children: o, defaultChecked: s, disabled: f, form: d, name: m, onCheckedChange: h, required: p, value: b = "on", internal_do_not_use_render: S } = n, [_, N] = Wd({
    prop: u,
    defaultProp: s ?? !1,
    onChange: h,
    caller: ev
  }), [j, B] = E.useState(null), [P, J] = E.useState(null), [ee, L] = E.useState(null), pe = j ? !!d || !!j.closest("form") : !0, te = {
    checked: _,
    disabled: f,
    setChecked: N,
    control: j,
    setControl: B,
    name: m,
    form: d,
    value: b,
    userClick: ee,
    onUserClick: L,
    required: p,
    defaultChecked: Rn(s) ? !1 : s,
    isFormControl: pe,
    bubbleInput: P,
    setBubbleInput: J
  };
  return /* @__PURE__ */ (0, q.jsx)(kE, {
    scope: r,
    ...te,
    children: Mg(S) ? S(te) : o
  });
}
Na(xg, "CheckboxProvider");
var YE = "CheckboxTrigger", GE = /* @__PURE__ */ E.forwardRef(/* @__PURE__ */ Na(function({ __scopeCheckbox: r, onKeyDown: u, onClick: o, ...s }, f) {
  const { control: d, value: m, disabled: h, checked: p, required: b, setControl: S, setChecked: _, onUserClick: N, isFormControl: j, bubbleInput: B } = tv(YE, r), P = pc(f, S), J = E.useRef(p);
  return E.useEffect(() => {
    const ee = d?.form;
    if (ee) {
      const L = /* @__PURE__ */ Na(() => _(J.current), "reset");
      return ee.addEventListener("reset", L), () => ee.removeEventListener("reset", L);
    }
  }, [d, _]), /* @__PURE__ */ (0, q.jsx)(gc.button, {
    type: "button",
    role: "checkbox",
    "aria-checked": Rn(p) ? "mixed" : p,
    "aria-required": b,
    "data-state": nv(p),
    "data-disabled": h ? "" : void 0,
    disabled: h,
    value: m,
    ...s,
    ref: P,
    onKeyDown: uc(u, (ee) => {
      ee.key === "Enter" && ee.preventDefault();
    }),
    onClick: uc(o, (ee) => {
      const L = ee.isPropagationStopped();
      N({
        requestedChecked: Rn(p) ? !0 : !p,
        hasConsumerStoppedPropagation: L
      }), _((pe) => Rn(pe) ? !0 : !pe), B && j && (L || ee.stopPropagation());
    })
  });
}, "CheckboxTrigger")), XE = /* @__PURE__ */ E.forwardRef(/* @__PURE__ */ Na(function(r, u) {
  const { __scopeCheckbox: o, name: s, checked: f, defaultChecked: d, required: m, disabled: h, value: p, onCheckedChange: b, form: S, ..._ } = r;
  return /* @__PURE__ */ (0, q.jsx)(xg, {
    __scopeCheckbox: o,
    checked: f,
    defaultChecked: d,
    disabled: h,
    required: m,
    onCheckedChange: b,
    name: s,
    form: S,
    value: p,
    internal_do_not_use_render: ({ isFormControl: N }) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(GE, {
      ..._,
      ref: u,
      __scopeCheckbox: o
    }), N && /* @__PURE__ */ (0, q.jsx)(JE, { __scopeCheckbox: o })] })
  });
}, "Checkbox")), QE = "CheckboxIndicator", FE = /* @__PURE__ */ E.forwardRef(/* @__PURE__ */ Na(function(r, u) {
  const { __scopeCheckbox: o, forceMount: s, ...f } = r, d = tv(QE, o);
  return /* @__PURE__ */ (0, q.jsx)(jE, {
    present: s || Rn(d.checked) || d.checked === !0,
    children: /* @__PURE__ */ (0, q.jsx)(gc.span, {
      "data-state": nv(d.checked),
      "data-disabled": d.disabled ? "" : void 0,
      ...f,
      ref: u,
      style: {
        pointerEvents: "none",
        ...r.style
      }
    })
  });
}, "CheckboxIndicator")), KE = "CheckboxBubbleInput", JE = /* @__PURE__ */ E.forwardRef(/* @__PURE__ */ Na(function({ __scopeCheckbox: r, onClick: u, ...o }, s) {
  const { control: f, userClick: d, checked: m, defaultChecked: h, required: p, disabled: b, name: S, value: _, form: N, bubbleInput: j, setBubbleInput: B } = tv(KE, r), P = pc(s, B), J = Dg(f), ee = E.useRef(!1), L = E.useRef(m), pe = E.useRef(d), te = E.useRef(null);
  E.useEffect(() => {
    const be = j;
    if (!be) return;
    const ve = window.HTMLInputElement.prototype, ge = Object.getOwnPropertyDescriptor(ve, "checked").set;
    if (!ge) return;
    const we = L.current !== m;
    L.current = m;
    const ne = d !== null && d !== pe.current;
    if (pe.current = d, ne)
      te.current = we ? null : d, we && (be.indeterminate = Rn(m), ge.call(be, Rn(m) ? !1 : m)), be.dispatchEvent(new Event("click", { bubbles: !d.hasConsumerStoppedPropagation }));
    else if (we) {
      const le = te.current;
      te.current = null;
      const ie = le?.requestedChecked === m;
      ee.current = !0, be.indeterminate = Rn(m), ge.call(be, Rn(m) ? !1 : m), be.dispatchEvent(new Event("click", { bubbles: !(ie && le.hasConsumerStoppedPropagation) })), ee.current = !1;
    }
  }, [
    j,
    m,
    d
  ]);
  const K = E.useRef(Rn(m) ? !1 : m);
  return /* @__PURE__ */ (0, q.jsx)(gc.input, {
    type: "checkbox",
    "aria-hidden": !0,
    defaultChecked: h ?? K.current,
    required: p,
    disabled: b,
    name: S,
    value: _,
    form: N,
    ...o,
    tabIndex: -1,
    ref: P,
    onClick: uc(u, (be) => {
      ee.current && be.stopPropagation();
    }),
    style: {
      ...o.style,
      ...J,
      position: "absolute",
      pointerEvents: "none",
      opacity: 0,
      margin: 0,
      transform: "translateX(-100%)"
    }
  });
}, "CheckboxBubbleInput"));
function Mg(n) {
  return typeof n == "function";
}
Na(Mg, "isFunction");
function Rn(n) {
  return n === "indeterminate";
}
Na(Rn, "isIndeterminate");
function nv(n) {
  return Rn(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
Na(nv, "getState");
var IE = Object.defineProperty, jg = (n, r) => IE(n, "name", {
  value: r,
  configurable: !0
}), Ug = "Popper", [Vg, Zg] = /* @__PURE__ */ _c(Ug), [E3, O3] = Vg(Ug), PE = "PopperContent", [z3, A3] = Vg(PE);
function WE(n) {
  return n !== null;
}
jg(WE, "isNotNull");
function eO(n) {
  const [r, u = "center"] = n.split("-");
  return [r, u];
}
jg(eO, "getSideAndAlignFromPlacement");
var tO = Object.defineProperty, ir = (n, r) => tO(n, "name", {
  value: r,
  configurable: !0
}), [av, T3] = /* @__PURE__ */ _c("Tooltip", [Zg]), N3 = Zg(), nO = "TooltipProvider", aO = 700, [rO, C3] = av(nO), lO = /* @__PURE__ */ ir((n) => {
  const { __scopeTooltip: r, delayDuration: u = aO, skipDelayDuration: o = 300, disableHoverableContent: s = !1, children: f } = n, d = E.useRef(!0), m = E.useRef(!1), h = E.useRef(0);
  return E.useEffect(() => {
    const p = h.current;
    return () => window.clearTimeout(p);
  }, []), /* @__PURE__ */ (0, q.jsx)(rO, {
    scope: r,
    isOpenDelayedRef: d,
    delayDuration: u,
    onOpen: E.useCallback(() => {
      o <= 0 || (window.clearTimeout(h.current), d.current = !1);
    }, [o]),
    onClose: E.useCallback(() => {
      o <= 0 || (window.clearTimeout(h.current), h.current = window.setTimeout(() => d.current = !0, o));
    }, [o]),
    isPointerInTransitRef: m,
    onPointerInTransitChange: E.useCallback((p) => {
      m.current = p;
    }, []),
    disableHoverableContent: s,
    children: f
  });
}, "TooltipProvider"), uO = "Tooltip", [R3, w3] = av(uO), iO = "TooltipPortal", [D3, x3] = av(iO, { forceMount: void 0 });
function oO(n, r) {
  const u = Math.abs(r.top - n.y), o = Math.abs(r.bottom - n.y), s = Math.abs(r.right - n.x), f = Math.abs(r.left - n.x);
  switch (Math.min(u, o, s, f)) {
    case f:
      return "left";
    case s:
      return "right";
    case u:
      return "top";
    case o:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
ir(oO, "getExitSideFromRect");
function cO(n, r, u = 5) {
  const o = [];
  switch (r) {
    case "top":
      o.push({
        x: n.x - u,
        y: n.y + u
      }, {
        x: n.x + u,
        y: n.y + u
      });
      break;
    case "bottom":
      o.push({
        x: n.x - u,
        y: n.y - u
      }, {
        x: n.x + u,
        y: n.y - u
      });
      break;
    case "left":
      o.push({
        x: n.x + u,
        y: n.y - u
      }, {
        x: n.x + u,
        y: n.y + u
      });
      break;
    case "right":
      o.push({
        x: n.x - u,
        y: n.y - u
      }, {
        x: n.x - u,
        y: n.y + u
      });
  }
  return o;
}
ir(cO, "getPaddedExitPoints");
function sO(n) {
  const { top: r, right: u, bottom: o, left: s } = n;
  return [
    {
      x: s,
      y: r
    },
    {
      x: u,
      y: r
    },
    {
      x: u,
      y: o
    },
    {
      x: s,
      y: o
    }
  ];
}
ir(sO, "getPointsFromRect");
function fO(n, r) {
  const { x: u, y: o } = n;
  let s = !1;
  for (let f = 0, d = r.length - 1; f < r.length; d = f++) {
    const m = r[f], h = r[d], p = m.x, b = m.y, S = h.x, _ = h.y;
    b > o != _ > o && u < (S - p) * (o - b) / (_ - b) + p && (s = !s);
  }
  return s;
}
ir(fO, "isPointInPolygon");
function dO(n) {
  const r = n.slice();
  return r.sort((u, o) => u.x < o.x ? -1 : u.x > o.x ? 1 : u.y < o.y ? -1 : u.y > o.y ? 1 : 0), Bg(r);
}
ir(dO, "getHull");
function Bg(n) {
  if (n.length <= 1) return n.slice();
  const r = [];
  for (let o = 0; o < n.length; o++) {
    const s = n[o];
    for (; r.length >= 2; ) {
      const f = r[r.length - 1], d = r[r.length - 2];
      if ((f.x - d.x) * (s.y - d.y) >= (f.y - d.y) * (s.x - d.x)) r.pop();
      else break;
    }
    r.push(s);
  }
  r.pop();
  const u = [];
  for (let o = n.length - 1; o >= 0; o--) {
    const s = n[o];
    for (; u.length >= 2; ) {
      const f = u[u.length - 1], d = u[u.length - 2];
      if ((f.x - d.x) * (s.y - d.y) >= (f.y - d.y) * (s.x - d.x)) u.pop();
      else break;
    }
    u.push(s);
  }
  return u.pop(), r.length === 1 && u.length === 1 && r[0].x === u[0].x && r[0].y === u[0].y ? r : r.concat(u);
}
ir(Bg, "getHullPresorted");
function vO(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const u of n)
    if (typeof u == "string")
      for (const o of String(u).trim().split(/\s+/)) o && r.add(o);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
ir(vO, "concatAriaDescribedby");
var mO = /* @__PURE__ */ Ln(((n, r) => {
  var u;
  (function() {
    "use strict";
    var o = {}.hasOwnProperty;
    function s() {
      for (var m = "", h = 0; h < arguments.length; h++) {
        var p = arguments[h];
        p && (m = d(m, f(p)));
      }
      return m;
    }
    function f(m) {
      if (typeof m == "string" || typeof m == "number") return m;
      if (typeof m != "object") return "";
      if (Array.isArray(m)) return s.apply(null, m);
      if (m.toString !== Object.prototype.toString && !m.toString.toString().includes("[native code]")) return m.toString();
      var h = "";
      for (var p in m) o.call(m, p) && m[p] && (h = d(h, p));
      return h;
    }
    function d(m, h) {
      return h ? m ? m + " " + h : m + h : m;
    }
    typeof r < "u" && r.exports ? (s.default = s, r.exports = s) : typeof u == "function" && typeof u.amd == "object" && u.amd ? u("classnames", [], function() {
      return s;
    }) : window.classNames = s;
  })();
})), or = { asChild: { type: "boolean" } }, Hg = {
  width: {
    type: "string",
    className: "rt-r-w",
    customProperties: ["--width"],
    responsive: !0
  },
  minWidth: {
    type: "string",
    className: "rt-r-min-w",
    customProperties: ["--min-width"],
    responsive: !0
  },
  maxWidth: {
    type: "string",
    className: "rt-r-max-w",
    customProperties: ["--max-width"],
    responsive: !0
  }
}, $g = {
  height: {
    type: "string",
    className: "rt-r-h",
    customProperties: ["--height"],
    responsive: !0
  },
  minHeight: {
    type: "string",
    className: "rt-r-min-h",
    customProperties: ["--min-height"],
    responsive: !0
  },
  maxHeight: {
    type: "string",
    className: "rt-r-max-h",
    customProperties: ["--max-height"],
    responsive: !0
  }
}, rv = [
  "gray",
  "gold",
  "bronze",
  "brown",
  "yellow",
  "amber",
  "orange",
  "tomato",
  "red",
  "ruby",
  "crimson",
  "pink",
  "plum",
  "purple",
  "violet",
  "iris",
  "indigo",
  "blue",
  "cyan",
  "teal",
  "jade",
  "green",
  "grass",
  "lime",
  "mint",
  "sky"
], hO = [
  "auto",
  "gray",
  "mauve",
  "slate",
  "sage",
  "olive",
  "sand"
], yi = { color: {
  type: "enum",
  values: rv,
  default: void 0
} }, Lg = { color: {
  type: "enum",
  values: rv,
  default: ""
} }, pi = { highContrast: {
  type: "boolean",
  className: "rt-high-contrast",
  default: void 0
} }, lv = { trim: {
  type: "enum",
  className: "rt-r-lt",
  values: [
    "normal",
    "start",
    "end",
    "both"
  ],
  responsive: !0
} }, qg = { align: {
  type: "enum",
  className: "rt-r-ta",
  values: [
    "left",
    "center",
    "right"
  ],
  responsive: !0
} }, uv = { wrap: {
  type: "enum",
  className: "rt-r-tw",
  values: [
    "wrap",
    "nowrap",
    "pretty",
    "balance"
  ],
  responsive: !0
} }, iv = { truncate: {
  type: "boolean",
  className: "rt-truncate"
} }, ov = { weight: {
  type: "enum",
  className: "rt-r-weight",
  values: [
    "light",
    "regular",
    "medium",
    "bold"
  ],
  responsive: !0
} }, yO = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6"
], pO = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9"
], gO = {
  as: {
    type: "enum",
    values: yO,
    default: "h1"
  },
  ...or,
  size: {
    type: "enum",
    className: "rt-r-size",
    values: pO,
    default: "6",
    responsive: !0
  },
  ...ov,
  ...qg,
  ...lv,
  ...iv,
  ...uv,
  ...yi,
  ...pi
}, _O = [
  "initial",
  "xs",
  "sm",
  "md",
  "lg",
  "xl"
], cv = new Set(_O);
function kg(n, r) {
  return Object.prototype.hasOwnProperty.call(n, r);
}
function li(n) {
  return typeof n == "object" && n !== null && Object.keys(n).some((r) => cv.has(r));
}
function bO({ className: n, customProperties: r, ...u }) {
  return [Yg({
    allowArbitraryValues: !0,
    className: n,
    ...u
  }), SO({
    customProperties: r,
    ...u
  })];
}
function Yg({ allowArbitraryValues: n, value: r, className: u, propValues: o, parseValue: s = (f) => f }) {
  const f = [];
  if (r) {
    if (typeof r == "string" && o.includes(r)) return np(u, r, s);
    if (li(r)) {
      const d = r;
      for (const m in d) {
        if (!kg(d, m) || !cv.has(m)) continue;
        const h = d[m];
        if (h !== void 0) {
          if (o.includes(h)) {
            const p = np(u, h, s), b = m === "initial" ? p : `${m}:${p}`;
            f.push(b);
          } else if (n) {
            const p = m === "initial" ? u : `${m}:${u}`;
            f.push(p);
          }
        }
      }
      return f.join(" ");
    }
    if (n) return u;
  }
}
function np(n, r, u) {
  const o = n ? "-" : "", s = u(r), f = s?.startsWith("-");
  return `${f ? "-" : ""}${n}${o}${f ? s?.substring(1) : s}`;
}
function SO({ customProperties: n, value: r, propValues: u, parseValue: o = (s) => s }) {
  let s = {};
  if (!(!r || typeof r == "string" && u.includes(r))) {
    if (typeof r == "string" && (s = Object.fromEntries(n.map((f) => [f, r]))), li(r)) {
      const f = r;
      for (const d in f) {
        if (!kg(f, d) || !cv.has(d)) continue;
        const m = f[d];
        if (!u.includes(m)) for (const h of n) s = {
          [d === "initial" ? h : `${h}-${d}`]: m,
          ...s
        };
      }
    }
    for (const f in s) {
      const d = s[f];
      d !== void 0 && (s[f] = o(d));
    }
    return s;
  }
}
function ap(...n) {
  let r = {};
  for (const u of n) u && (r = {
    ...r,
    ...u
  });
  return Object.keys(r).length ? r : void 0;
}
var Dt = /* @__PURE__ */ hc(mO());
function EO(...n) {
  return Object.assign({}, ...n);
}
function xn(n, ...r) {
  let u, o;
  const s = { ...n }, f = EO(...r);
  for (const d in f) {
    let m = s[d];
    const h = f[d];
    if (h.default !== void 0 && m === void 0 && (m = h.default), h.type === "enum" && ![h.default, ...h.values].includes(m) && !li(m) && (m = h.default), s[d] = m, "className" in h && h.className) {
      delete s[d];
      const p = "responsive" in h;
      if (!m || li(m) && !p) continue;
      if (li(m) && (h.default !== void 0 && m.initial === void 0 && (m.initial = h.default), h.type === "enum" && ([h.default, ...h.values].includes(m.initial) || (m.initial = h.default))), h.type === "enum") {
        const b = Yg({
          allowArbitraryValues: !1,
          value: m,
          className: h.className,
          propValues: h.values,
          parseValue: h.parseValue
        });
        u = (0, Dt.default)(u, b);
        continue;
      }
      if (h.type === "string" || h.type === "enum | string") {
        const b = h.type === "string" ? [] : h.values, [S, _] = bO({
          className: h.className,
          customProperties: h.customProperties,
          propValues: b,
          parseValue: h.parseValue,
          value: m
        });
        o = ap(o, _), u = (0, Dt.default)(u, S);
        continue;
      }
      if (h.type === "boolean" && m) {
        u = (0, Dt.default)(u, h.className);
        continue;
      }
    }
  }
  return s.className = (0, Dt.default)(u, n.className), s.style = ap(o, n.style), s;
}
var Br = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "-1",
  "-2",
  "-3",
  "-4",
  "-5",
  "-6",
  "-7",
  "-8",
  "-9"
], Ra = {
  m: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-m",
    customProperties: ["--m"]
  },
  mx: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-mx",
    customProperties: ["--ml", "--mr"]
  },
  my: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-my",
    customProperties: ["--mt", "--mb"]
  },
  mt: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-mt",
    customProperties: ["--mt"]
  },
  mr: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-mr",
    customProperties: ["--mr"]
  },
  mb: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-mb",
    customProperties: ["--mb"]
  },
  ml: {
    type: "enum | string",
    values: Br,
    responsive: !0,
    className: "rt-r-ml",
    customProperties: ["--ml"]
  }
}, gi = E.forwardRef((n, r) => {
  const { children: u, className: o, asChild: s, as: f = "h1", color: d, ...m } = xn(n, gO, Ra);
  return E.createElement(Pl, {
    "data-accent-color": d,
    ...m,
    ref: r,
    className: (0, Dt.default)("rt-Heading", o)
  }, s ? u : E.createElement(f, null, u));
});
gi.displayName = "Heading";
var OO = [
  "span",
  "div",
  "label",
  "p"
], zO = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9"
], AO = {
  as: {
    type: "enum",
    values: OO,
    default: "span"
  },
  ...or,
  size: {
    type: "enum",
    className: "rt-r-size",
    values: zO,
    responsive: !0
  },
  ...ov,
  ...qg,
  ...lv,
  ...iv,
  ...uv,
  ...yi,
  ...pi
}, Fl = E.forwardRef((n, r) => {
  const { children: u, className: o, asChild: s, as: f = "span", color: d, ...m } = xn(n, AO, Ra);
  return E.createElement(Pl, {
    "data-accent-color": d,
    ...m,
    ref: r,
    className: (0, Dt.default)("rt-Text", o)
  }, s ? u : E.createElement(f, null, u));
});
Fl.displayName = "Text";
function TO(n) {
  switch (n) {
    case "tomato":
    case "red":
    case "ruby":
    case "crimson":
    case "pink":
    case "plum":
    case "purple":
    case "violet":
      return "mauve";
    case "iris":
    case "indigo":
    case "blue":
    case "sky":
    case "cyan":
      return "slate";
    case "teal":
    case "jade":
    case "mint":
    case "green":
      return "sage";
    case "grass":
    case "lime":
      return "olive";
    case "yellow":
    case "amber":
    case "orange":
    case "brown":
    case "gold":
    case "bronze":
      return "sand";
    case "gray":
      return "gray";
  }
}
var Gg = [
  "none",
  "small",
  "medium",
  "large",
  "full"
], Xg = { radius: {
  type: "enum",
  values: Gg,
  default: void 0
} }, NO = [
  "inherit",
  "light",
  "dark"
], CO = ["solid", "translucent"], RO = [
  "90%",
  "95%",
  "100%",
  "105%",
  "110%"
], hn = {
  ...or,
  hasBackground: {
    type: "boolean",
    default: !0
  },
  appearance: {
    type: "enum",
    values: NO,
    default: "inherit"
  },
  accentColor: {
    type: "enum",
    values: rv,
    default: "indigo"
  },
  grayColor: {
    type: "enum",
    values: hO,
    default: "auto"
  },
  panelBackground: {
    type: "enum",
    values: CO,
    default: "translucent"
  },
  radius: {
    type: "enum",
    values: Gg,
    default: "medium"
  },
  scaling: {
    type: "enum",
    values: RO,
    default: "100%"
  }
}, kl = () => {
}, Nd = E.createContext(void 0), Qg = E.forwardRef((n, r) => E.useContext(Nd) === void 0 ? E.createElement(lO, { delayDuration: 200 }, E.createElement(ZE, { dir: "ltr" }, E.createElement(Fg, {
  ...n,
  ref: r
}))) : E.createElement(sv, {
  ...n,
  ref: r
}));
Qg.displayName = "Theme";
var Fg = E.forwardRef((n, r) => {
  const { appearance: u = hn.appearance.default, accentColor: o = hn.accentColor.default, grayColor: s = hn.grayColor.default, panelBackground: f = hn.panelBackground.default, radius: d = hn.radius.default, scaling: m = hn.scaling.default, hasBackground: h = hn.hasBackground.default, ...p } = n, [b, S] = E.useState(u);
  E.useEffect(() => S(u), [u]);
  const [_, N] = E.useState(o);
  E.useEffect(() => N(o), [o]);
  const [j, B] = E.useState(s);
  E.useEffect(() => B(s), [s]);
  const [P, J] = E.useState(f);
  E.useEffect(() => J(f), [f]);
  const [ee, L] = E.useState(d);
  E.useEffect(() => L(d), [d]);
  const [pe, te] = E.useState(m);
  return E.useEffect(() => te(m), [m]), E.createElement(sv, {
    ...p,
    ref: r,
    isRoot: !0,
    hasBackground: h,
    appearance: b,
    accentColor: _,
    grayColor: j,
    panelBackground: P,
    radius: ee,
    scaling: pe,
    onAppearanceChange: S,
    onAccentColorChange: N,
    onGrayColorChange: B,
    onPanelBackgroundChange: J,
    onRadiusChange: L,
    onScalingChange: te
  });
});
Fg.displayName = "ThemeRoot";
var sv = E.forwardRef((n, r) => {
  const u = E.useContext(Nd), { asChild: o, isRoot: s, hasBackground: f, appearance: d = u?.appearance ?? hn.appearance.default, accentColor: m = u?.accentColor ?? hn.accentColor.default, grayColor: h = u?.resolvedGrayColor ?? hn.grayColor.default, panelBackground: p = u?.panelBackground ?? hn.panelBackground.default, radius: b = u?.radius ?? hn.radius.default, scaling: S = u?.scaling ?? hn.scaling.default, onAppearanceChange: _ = kl, onAccentColorChange: N = kl, onGrayColorChange: j = kl, onPanelBackgroundChange: B = kl, onRadiusChange: P = kl, onScalingChange: J = kl, ...ee } = n, L = o ? Pl : "div", pe = h === "auto" ? TO(m) : h, te = n.appearance === "light" || n.appearance === "dark", K = f === void 0 ? s || te : f;
  return E.createElement(Nd.Provider, { value: E.useMemo(() => ({
    appearance: d,
    accentColor: m,
    grayColor: h,
    resolvedGrayColor: pe,
    panelBackground: p,
    radius: b,
    scaling: S,
    onAppearanceChange: _,
    onAccentColorChange: N,
    onGrayColorChange: j,
    onPanelBackgroundChange: B,
    onRadiusChange: P,
    onScalingChange: J
  }), [
    d,
    m,
    h,
    pe,
    p,
    b,
    S,
    _,
    N,
    j,
    B,
    P,
    J
  ]) }, E.createElement(L, {
    "data-is-root-theme": s ? "true" : "false",
    "data-accent-color": m,
    "data-gray-color": pe,
    "data-has-background": K ? "true" : "false",
    "data-panel-background": p,
    "data-radius": b,
    "data-scaling": S,
    ref: r,
    ...ee,
    className: (0, Dt.default)("radix-themes", {
      light: d === "light",
      dark: d === "dark"
    }, ee.className)
  }));
});
sv.displayName = "ThemeImpl";
function wO(n, r) {
  const { asChild: u, children: o } = n;
  if (!u) return typeof r == "function" ? r(o) : r;
  const s = E.Children.only(o);
  return E.cloneElement(s, { children: typeof r == "function" ? r(s.props.children) : r });
}
var Kg = Pl;
var DO = ["div", "span"], xO = [
  "none",
  "inline",
  "inline-block",
  "block",
  "contents"
], MO = {
  as: {
    type: "enum",
    values: DO,
    default: "div"
  },
  ...or,
  display: {
    type: "enum",
    className: "rt-r-display",
    values: xO,
    responsive: !0
  }
}, Hr = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9"
], Wo = {
  p: {
    type: "enum | string",
    className: "rt-r-p",
    customProperties: ["--p"],
    values: Hr,
    responsive: !0
  },
  px: {
    type: "enum | string",
    className: "rt-r-px",
    customProperties: ["--pl", "--pr"],
    values: Hr,
    responsive: !0
  },
  py: {
    type: "enum | string",
    className: "rt-r-py",
    customProperties: ["--pt", "--pb"],
    values: Hr,
    responsive: !0
  },
  pt: {
    type: "enum | string",
    className: "rt-r-pt",
    customProperties: ["--pt"],
    values: Hr,
    responsive: !0
  },
  pr: {
    type: "enum | string",
    className: "rt-r-pr",
    customProperties: ["--pr"],
    values: Hr,
    responsive: !0
  },
  pb: {
    type: "enum | string",
    className: "rt-r-pb",
    customProperties: ["--pb"],
    values: Hr,
    responsive: !0
  },
  pl: {
    type: "enum | string",
    className: "rt-r-pl",
    customProperties: ["--pl"],
    values: Hr,
    responsive: !0
  }
}, ud = [
  "visible",
  "hidden",
  "clip",
  "scroll",
  "auto"
], jO = [
  "static",
  "relative",
  "absolute",
  "fixed",
  "sticky"
], ti = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "-1",
  "-2",
  "-3",
  "-4",
  "-5",
  "-6",
  "-7",
  "-8",
  "-9"
], UO = ["0", "1"], VO = ["0", "1"], ZO = [
  "start",
  "center",
  "end",
  "baseline",
  "stretch"
], BO = [
  "start",
  "center",
  "end",
  "baseline",
  "stretch"
], fv = {
  ...Wo,
  ...Hg,
  ...$g,
  position: {
    type: "enum",
    className: "rt-r-position",
    values: jO,
    responsive: !0
  },
  inset: {
    type: "enum | string",
    className: "rt-r-inset",
    customProperties: ["--inset"],
    values: ti,
    responsive: !0
  },
  top: {
    type: "enum | string",
    className: "rt-r-top",
    customProperties: ["--top"],
    values: ti,
    responsive: !0
  },
  right: {
    type: "enum | string",
    className: "rt-r-right",
    customProperties: ["--right"],
    values: ti,
    responsive: !0
  },
  bottom: {
    type: "enum | string",
    className: "rt-r-bottom",
    customProperties: ["--bottom"],
    values: ti,
    responsive: !0
  },
  left: {
    type: "enum | string",
    className: "rt-r-left",
    customProperties: ["--left"],
    values: ti,
    responsive: !0
  },
  overflow: {
    type: "enum",
    className: "rt-r-overflow",
    values: ud,
    responsive: !0
  },
  overflowX: {
    type: "enum",
    className: "rt-r-ox",
    values: ud,
    responsive: !0
  },
  overflowY: {
    type: "enum",
    className: "rt-r-oy",
    values: ud,
    responsive: !0
  },
  flexBasis: {
    type: "string",
    className: "rt-r-fb",
    customProperties: ["--flex-basis"],
    responsive: !0
  },
  flexShrink: {
    type: "enum | string",
    className: "rt-r-fs",
    customProperties: ["--flex-shrink"],
    values: UO,
    responsive: !0
  },
  flexGrow: {
    type: "enum | string",
    className: "rt-r-fg",
    customProperties: ["--flex-grow"],
    values: VO,
    responsive: !0
  },
  gridArea: {
    type: "string",
    className: "rt-r-ga",
    customProperties: ["--grid-area"],
    responsive: !0
  },
  gridColumn: {
    type: "string",
    className: "rt-r-gc",
    customProperties: ["--grid-column"],
    responsive: !0
  },
  gridColumnStart: {
    type: "string",
    className: "rt-r-gcs",
    customProperties: ["--grid-column-start"],
    responsive: !0
  },
  gridColumnEnd: {
    type: "string",
    className: "rt-r-gce",
    customProperties: ["--grid-column-end"],
    responsive: !0
  },
  gridRow: {
    type: "string",
    className: "rt-r-gr",
    customProperties: ["--grid-row"],
    responsive: !0
  },
  gridRowStart: {
    type: "string",
    className: "rt-r-grs",
    customProperties: ["--grid-row-start"],
    responsive: !0
  },
  gridRowEnd: {
    type: "string",
    className: "rt-r-gre",
    customProperties: ["--grid-row-end"],
    responsive: !0
  },
  alignSelf: {
    type: "enum",
    className: "rt-r-as",
    values: ZO,
    responsive: !0
  },
  justifySelf: {
    type: "enum",
    className: "rt-r-js",
    values: BO,
    responsive: !0
  }
}, qr = E.forwardRef((n, r) => {
  const { className: u, asChild: o, as: s = "div", ...f } = xn(n, MO, fv, Ra);
  return E.createElement(o ? Kg : s, {
    ...f,
    ref: r,
    className: (0, Dt.default)("rt-Box", u)
  });
});
qr.displayName = "Box";
var HO = [
  "1",
  "2",
  "3",
  "4"
], $O = [
  "classic",
  "solid",
  "soft",
  "surface",
  "outline",
  "ghost"
], rp = {
  ...or,
  size: {
    type: "enum",
    className: "rt-r-size",
    values: HO,
    default: "2",
    responsive: !0
  },
  variant: {
    type: "enum",
    className: "rt-variant",
    values: $O,
    default: "solid"
  },
  ...Lg,
  ...pi,
  ...Xg,
  loading: {
    type: "boolean",
    className: "rt-loading",
    default: !1
  }
}, id = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9"
], LO = {
  gap: {
    type: "enum | string",
    className: "rt-r-gap",
    customProperties: ["--gap"],
    values: id,
    responsive: !0
  },
  gapX: {
    type: "enum | string",
    className: "rt-r-cg",
    customProperties: ["--column-gap"],
    values: id,
    responsive: !0
  },
  gapY: {
    type: "enum | string",
    className: "rt-r-rg",
    customProperties: ["--row-gap"],
    values: id,
    responsive: !0
  }
}, qO = ["div", "span"], kO = [
  "none",
  "inline-flex",
  "flex"
], YO = [
  "row",
  "column",
  "row-reverse",
  "column-reverse"
], GO = [
  "start",
  "center",
  "end",
  "baseline",
  "stretch"
], XO = [
  "start",
  "center",
  "end",
  "between"
], QO = [
  "nowrap",
  "wrap",
  "wrap-reverse"
], Jg = {
  as: {
    type: "enum",
    values: qO,
    default: "div"
  },
  ...or,
  display: {
    type: "enum",
    className: "rt-r-display",
    values: kO,
    responsive: !0
  },
  direction: {
    type: "enum",
    className: "rt-r-fd",
    values: YO,
    responsive: !0
  },
  align: {
    type: "enum",
    className: "rt-r-ai",
    values: GO,
    responsive: !0
  },
  justify: {
    type: "enum",
    className: "rt-r-jc",
    values: XO,
    parseValue: FO,
    responsive: !0
  },
  wrap: {
    type: "enum",
    className: "rt-r-fw",
    values: QO,
    responsive: !0
  },
  ...LO
};
function FO(n) {
  return n === "between" ? "space-between" : n;
}
var Yr = E.forwardRef((n, r) => {
  const { className: u, asChild: o, as: s = "div", ...f } = xn(n, Jg, fv, Ra);
  return E.createElement(o ? Kg : s, {
    ...f,
    ref: r,
    className: (0, Dt.default)("rt-Flex", u)
  });
});
Yr.displayName = "Flex";
var KO = {
  size: {
    type: "enum",
    className: "rt-r-size",
    values: [
      "1",
      "2",
      "3"
    ],
    default: "2",
    responsive: !0
  },
  loading: {
    type: "boolean",
    default: !0
  }
}, bc = E.forwardRef((n, r) => {
  const { className: u, children: o, loading: s, ...f } = xn(n, KO, Ra);
  if (!s) return o;
  const d = E.createElement("span", {
    ...f,
    ref: r,
    className: (0, Dt.default)("rt-Spinner", u)
  }, E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }), E.createElement("span", { className: "rt-SpinnerLeaf" }));
  return o === void 0 ? d : E.createElement(Yr, {
    asChild: !0,
    position: "relative",
    align: "center",
    justify: "center"
  }, E.createElement("span", null, E.createElement("span", {
    "aria-hidden": !0,
    style: {
      display: "contents",
      visibility: "hidden"
    },
    inert: void 0
  }, o), E.createElement(Yr, {
    asChild: !0,
    align: "center",
    justify: "center",
    position: "absolute",
    inset: "0"
  }, E.createElement("span", null, d))));
});
bc.displayName = "Spinner";
var JO = OE;
function IO(n, r) {
  if (n !== void 0) return typeof n == "string" ? r(n) : Object.fromEntries(Object.entries(n).map(([u, o]) => [u, r(o)]));
}
function PO(n) {
  switch (n) {
    case "1":
      return "1";
    case "2":
    case "3":
      return "2";
    case "4":
      return "3";
  }
}
var Ig = E.forwardRef((n, r) => {
  const { size: u = rp.size.default } = n, { className: o, children: s, asChild: f, color: d, radius: m, disabled: h = n.loading, ...p } = xn(n, rp, Ra), b = f ? Pl : "button";
  return E.createElement(b, {
    "data-disabled": h || void 0,
    "data-accent-color": d,
    "data-radius": m,
    ...p,
    ref: r,
    className: (0, Dt.default)("rt-reset", "rt-BaseButton", o),
    disabled: h
  }, n.loading ? E.createElement(E.Fragment, null, E.createElement("span", {
    style: {
      display: "contents",
      visibility: "hidden"
    },
    "aria-hidden": !0
  }, s), E.createElement(JO, null, s), E.createElement(Yr, {
    asChild: !0,
    align: "center",
    justify: "center",
    position: "absolute",
    inset: "0"
  }, E.createElement("span", null, E.createElement(bc, { size: IO(u, PO) })))) : s);
});
Ig.displayName = "BaseButton";
var lr = E.forwardRef(({ className: n, ...r }, u) => E.createElement(Ig, {
  ...r,
  ref: u,
  className: (0, Dt.default)("rt-Button", n)
}));
lr.displayName = "Button";
var WO = {
  size: {
    type: "enum",
    className: "rt-r-size",
    values: [
      "1",
      "2",
      "3"
    ],
    default: "2",
    responsive: !0
  },
  variant: {
    type: "enum",
    className: "rt-variant",
    values: [
      "classic",
      "surface",
      "soft"
    ],
    default: "surface"
  },
  ...yi,
  ...pi
}, Pg = E.forwardRef((n, r) => E.createElement("svg", {
  width: "9",
  height: "9",
  viewBox: "0 0 9 9",
  fill: "currentcolor",
  xmlns: "http://www.w3.org/2000/svg",
  ...n,
  ref: r
}, E.createElement("path", {
  fillRule: "evenodd",
  clipRule: "evenodd",
  d: "M0.75 4.5C0.75 4.08579 1.08579 3.75 1.5 3.75H7.5C7.91421 3.75 8.25 4.08579 8.25 4.5C8.25 4.91421 7.91421 5.25 7.5 5.25H1.5C1.08579 5.25 0.75 4.91421 0.75 4.5Z"
})));
Pg.displayName = "ThickDividerHorizontalIcon";
var Wg = E.forwardRef((n, r) => E.createElement("svg", {
  width: "9",
  height: "9",
  viewBox: "0 0 9 9",
  fill: "currentcolor",
  xmlns: "http://www.w3.org/2000/svg",
  ...n,
  ref: r
}, E.createElement("path", {
  fillRule: "evenodd",
  clipRule: "evenodd",
  d: "M8.53547 0.62293C8.88226 0.849446 8.97976 1.3142 8.75325 1.66099L4.5083 8.1599C4.38833 8.34356 4.19397 8.4655 3.9764 8.49358C3.75883 8.52167 3.53987 8.45309 3.3772 8.30591L0.616113 5.80777C0.308959 5.52987 0.285246 5.05559 0.563148 4.74844C0.84105 4.44128 1.31533 4.41757 1.62249 4.69547L3.73256 6.60459L7.49741 0.840706C7.72393 0.493916 8.18868 0.396414 8.53547 0.62293Z"
})));
Wg.displayName = "ThickCheckIcon";
var ez = E.forwardRef((n, r) => E.createElement("svg", {
  width: "9",
  height: "9",
  viewBox: "0 0 9 9",
  fill: "currentcolor",
  xmlns: "http://www.w3.org/2000/svg",
  ...n,
  ref: r
}, E.createElement("path", { d: "M0.135232 3.15803C0.324102 2.95657 0.640521 2.94637 0.841971 3.13523L4.5 6.56464L8.158 3.13523C8.3595 2.94637 8.6759 2.95657 8.8648 3.15803C9.0536 3.35949 9.0434 3.67591 8.842 3.86477L4.84197 7.6148C4.64964 7.7951 4.35036 7.7951 4.15803 7.6148L0.158031 3.86477C-0.0434285 3.67591 -0.0536285 3.35949 0.135232 3.15803Z" })));
ez.displayName = "ChevronDownIcon";
var tz = E.forwardRef((n, r) => E.createElement("svg", {
  width: "9",
  height: "9",
  viewBox: "0 0 9 9",
  fill: "currentcolor",
  xmlns: "http://www.w3.org/2000/svg",
  ...n,
  ref: r
}, E.createElement("path", {
  fillRule: "evenodd",
  clipRule: "evenodd",
  d: "M3.23826 0.201711C3.54108 -0.0809141 4.01567 -0.0645489 4.29829 0.238264L7.79829 3.98826C8.06724 4.27642 8.06724 4.72359 7.79829 5.01174L4.29829 8.76174C4.01567 9.06455 3.54108 9.08092 3.23826 8.79829C2.93545 8.51567 2.91909 8.04108 3.20171 7.73826L6.22409 4.5L3.20171 1.26174C2.91909 0.958928 2.93545 0.484337 3.23826 0.201711Z"
})));
tz.displayName = "ThickChevronRightIcon";
var dv = E.forwardRef((n, r) => {
  const { className: u, color: o, checked: s, defaultChecked: f, onCheckedChange: d, ...m } = xn(n, WO, Ra), [h, p] = Wd({
    prop: s,
    defaultProp: f,
    onChange: d
  });
  return E.createElement(XE, {
    "data-accent-color": o,
    ...m,
    defaultChecked: f,
    checked: h,
    onCheckedChange: p,
    asChild: !1,
    ref: r,
    className: (0, Dt.default)("rt-reset", "rt-BaseCheckboxRoot", "rt-CheckboxRoot", u)
  }, E.createElement(FE, {
    asChild: !0,
    className: "rt-BaseCheckboxIndicator rt-CheckboxIndicator"
  }, E.createElement(h === "indeterminate" ? Pg : Wg, null)));
});
dv.displayName = "Checkbox";
var nz = [
  "1",
  "2",
  "3",
  "4"
], az = ["none", "initial"], rz = [
  "left",
  "center",
  "right"
], lz = {
  ...or,
  size: {
    type: "enum",
    className: "rt-r-size",
    values: nz,
    default: "4",
    responsive: !0
  },
  display: {
    type: "enum",
    className: "rt-r-display",
    values: az,
    parseValue: uz,
    responsive: !0
  },
  align: {
    type: "enum",
    className: "rt-r-ai",
    values: rz,
    parseValue: iz,
    responsive: !0
  }
};
function uz(n) {
  return n === "initial" ? "flex" : n;
}
function iz(n) {
  return n === "left" ? "start" : n === "right" ? "end" : n;
}
var _i = E.forwardRef(({ width: n, minWidth: r, maxWidth: u, height: o, minHeight: s, maxHeight: f, ...d }, m) => {
  const { asChild: h, children: p, className: b, ...S } = xn(d, lz, fv, Ra), { className: _, style: N } = xn({
    width: n,
    minWidth: r,
    maxWidth: u,
    height: o,
    minHeight: s,
    maxHeight: f
  }, Hg, $g), j = h ? Pl : "div";
  return E.createElement(j, {
    ...S,
    ref: m,
    className: (0, Dt.default)("rt-Container", b)
  }, wO({
    asChild: h,
    children: p
  }, (B) => E.createElement("div", {
    className: (0, Dt.default)("rt-ContainerInner", _),
    style: N
  }, B)));
});
_i.displayName = "Container";
var oz = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9"
], cz = [
  "auto",
  "always",
  "hover",
  "none"
], sz = {
  ...or,
  size: {
    type: "enum",
    className: "rt-r-size",
    values: oz,
    responsive: !0
  },
  ...ov,
  ...lv,
  ...iv,
  ...uv,
  underline: {
    type: "enum",
    className: "rt-underline",
    values: cz,
    default: "auto"
  },
  ...Lg,
  ...pi
}, e_ = E.forwardRef((n, r) => {
  const { children: u, className: o, color: s, asChild: f, ...d } = xn(n, sz);
  return E.createElement(Fl, {
    ...d,
    "data-accent-color": s,
    ref: r,
    asChild: !0,
    className: (0, Dt.default)("rt-reset", "rt-Link", o)
  }, f ? u : E.createElement("a", null, u));
});
e_.displayName = "Link";
var fz = {
  size: {
    type: "enum",
    className: "rt-r-size",
    values: [
      "1",
      "2",
      "3"
    ],
    default: "2",
    responsive: !0
  },
  variant: {
    type: "enum",
    className: "rt-variant",
    values: [
      "classic",
      "surface",
      "soft"
    ],
    default: "surface"
  },
  ...yi,
  ...Xg
}, dz = {
  side: {
    type: "enum",
    values: ["left", "right"]
  },
  ...yi,
  gap: Jg.gap,
  px: Wo.px,
  pl: Wo.pl,
  pr: Wo.pr
}, wn = E.forwardRef((n, r) => {
  const u = E.useRef(null), { children: o, className: s, color: f, radius: d, style: m, ...h } = xn(n, fz, Ra);
  return E.createElement("div", {
    "data-accent-color": f,
    "data-radius": d,
    style: m,
    className: (0, Dt.default)("rt-TextFieldRoot", s),
    onPointerDown: (p) => {
      const b = p.target;
      if (b.closest("input, button, a")) return;
      const S = u.current;
      if (!S) return;
      const _ = b.closest(`
            .rt-TextFieldSlot[data-side='right'],
            .rt-TextFieldSlot:not([data-side='right']) ~ .rt-TextFieldSlot:not([data-side='left'])
          `) ? S.value.length : 0;
      requestAnimationFrame(() => {
        try {
          S.setSelectionRange(_, _);
        } catch {
        }
        S.focus();
      });
    }
  }, E.createElement("input", {
    spellCheck: "false",
    ...h,
    ref: Jd(u, r),
    className: "rt-reset rt-TextFieldInput"
  }), o);
});
wn.displayName = "TextField.Root";
var vz = E.forwardRef((n, r) => {
  const { className: u, color: o, side: s, ...f } = xn(n, dz);
  return E.createElement("div", {
    "data-accent-color": o,
    "data-side": s,
    ...f,
    ref: r,
    className: (0, Dt.default)("rt-TextFieldSlot", u)
  });
});
vz.displayName = "TextField.Slot";
var eu = (n) => n.type === "checkbox", Sc = (n) => n.type === "file", $r = (n) => n instanceof Date, dt = (n) => n == null, vv = (n) => typeof n == "object", Xe = (n) => !dt(n) && !Array.isArray(n) && vv(n) && !$r(n), Cd = (n) => Xe(n) && n.target ? eu(n.target) ? n.target.checked : Sc(n.target) ? n.target.files : n.target.value : n, mz = /[.[\]'"]/, tu = (n) => n.split(mz).filter(Boolean);
function hz(n, r) {
  const u = tu(r);
  let o = n._formValues, s = n._defaultValues;
  for (let f = 0; f < u.length - 1; f++) {
    const d = u[f];
    if (o = o == null ? o : o[d], s = s == null ? s : s[d], o === null || s === null) return null;
  }
}
var t_ = (n, r) => r.split(".").some((u, o, s) => !isNaN(Number(u)) && n.has(s.slice(0, o).join("."))), mv = typeof window < "u" && typeof window.HTMLElement < "u" && typeof document < "u";
function Ce(n) {
  if (n === null || typeof n != "object") return n;
  if (n instanceof Date) return new Date(n);
  const r = typeof Blob < "u" && n instanceof Blob, u = typeof FileList < "u" && n instanceof FileList;
  if (mv && (r || u)) return n;
  const o = Array.isArray(n), s = Object.getPrototypeOf(n);
  if (!o && s && s.constructor !== Object) return n;
  const f = o ? new Array(n.length) : Object.create(s);
  for (const d in n) Object.prototype.hasOwnProperty.call(n, d) && (f[d] = Ce(n[d]));
  return f;
}
var za = {
  BLUR: "blur",
  FOCUS_OUT: "focusout",
  CHANGE: "change",
  SUBMIT: "submit",
  TRIGGER: "trigger",
  VALID: "valid"
}, yn = {
  onBlur: "onBlur",
  onChange: "onChange",
  onSubmit: "onSubmit",
  onTouched: "onTouched",
  all: "all"
}, Rt = {
  max: "max",
  min: "min",
  maxLength: "maxLength",
  minLength: "minLength",
  pattern: "pattern",
  required: "required",
  validate: "validate"
}, yz = [
  Rt.required,
  Rt.min,
  Rt.max,
  Rt.minLength,
  Rt.maxLength,
  Rt.pattern,
  Rt.validate
], Ql = "form", fi = "root", hv = [
  "__proto__",
  "constructor",
  "prototype"
], pz = /^\w*$/, bi = (n) => pz.test(n), ze = (n) => n === void 0, X = (n, r, u) => {
  if (!r || !Xe(n)) return u;
  const o = bi(r) ? [r] : tu(r);
  if (o.some((f) => hv.includes(f))) return u;
  const s = o.reduce((f, d) => dt(f) ? void 0 : f[d], n);
  return ze(s) || s === n ? ze(n[r]) ? u : n[r] : s;
}, Ft = (n) => typeof n == "boolean", Bt = (n) => typeof n == "function", Be = (n, r, u) => {
  let o = -1;
  const s = bi(r) ? [r] : tu(r), f = s.length, d = f - 1;
  for (; ++o < f; ) {
    const m = s[o];
    let h = u;
    if (o !== d) {
      const p = n[m];
      h = Xe(p) || Array.isArray(p) ? p : isNaN(+s[o + 1]) ? {} : [];
    }
    if (hv.includes(m)) return;
    n[m] = h, n = n[m];
  }
}, yv = E.createContext(null);
yv.displayName = "HookFormControlContext";
var Ec = () => E.useContext(yv), n_ = (n, r, u, o = !0) => {
  const s = {};
  for (const f in n) Object.defineProperty(s, f, { get: () => {
    const d = f;
    return r._proxyFormState[d] !== yn.all && (r._proxyFormState[d] = !o || yn.all), u && (u[d] = !0), n[d];
  } });
  return s;
}, Oc = typeof window < "u" ? E.useLayoutEffect : E.useEffect, gz = (n) => {
  const r = n.constructor && n.constructor.prototype;
  return Xe(r) && r.hasOwnProperty("isPrototypeOf");
}, Rd = (n) => dt(n) || !vv(n), lp = (n, r) => r.length === 0 && !Array.isArray(n) && Object.getPrototypeOf(n) !== null && !gz(n);
function zt(n, r, u = !1, o = /* @__PURE__ */ new WeakMap()) {
  if (n === r) return !0;
  if (Rd(n) || Rd(r)) return Object.is(n, r);
  if ($r(n) && $r(r)) return Object.is(n.getTime(), r.getTime());
  if (Array.isArray(n) && Array.isArray(r) && n.length !== r.length) return !1;
  const s = Object.keys(n), f = Object.keys(r);
  if (s.length !== f.length) return !1;
  if (lp(n, s) || lp(r, f)) return Object.is(n, r);
  if (!s.length && Array.isArray(n) !== Array.isArray(r)) return !1;
  const d = o.get(n);
  if (d && d.has(r)) return !0;
  if (d) d.add(r);
  else {
    const m = /* @__PURE__ */ new WeakSet();
    m.add(r), o.set(n, m);
  }
  for (const m of s) {
    const h = n[m];
    if (!Object.prototype.hasOwnProperty.call(r, m)) return !1;
    if (!u || m !== "ref") {
      const p = r[m];
      if ($r(h) && $r(p) || (Xe(h) || Array.isArray(h)) && (Xe(p) || Array.isArray(p)) ? !zt(h, p, u, o) : !Object.is(h, p)) return !1;
    }
  }
  return !0;
}
var a_ = ({ defaultValues: n, ...r }) => ({
  ...Ce(r),
  defaultValues: n
});
function zc(n, r = Ce) {
  const u = E.useRef(!1), o = E.useRef(!1), s = E.useRef(void 0), f = E.useRef(0);
  return f.current++, !o.current && n && (o.current = !0, s.current = r(n())), {
    resyncIfNeeded: E.useCallback((d, m, h) => {
      if (d && (u.current || o.current && f.current > 1)) {
        const p = m();
        zt(s.current, p) || h(p);
      }
      u.current = !0;
    }, []),
    snapshot: E.useCallback((d, m) => {
      d && (s.current = r(m()));
    }, [r])
  };
}
function r_(n) {
  const r = Ec(), { control: u = r, disabled: o, name: s, exact: f } = n || {}, d = () => ({
    ...u._formState,
    defaultValues: u._defaultValues
  }), [m, h] = E.useState(d), p = E.useRef({
    isDirty: !1,
    isLoading: !1,
    dirtyFields: !1,
    touchedFields: !1,
    validatingFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1
  }), { resyncIfNeeded: b, snapshot: S } = zc(d, a_);
  return Oc(() => {
    b(!o, d, h);
    const _ = u._subscribe({
      name: s,
      formState: p.current,
      exact: f,
      callback: (N) => {
        !o && h({
          ...u._formState,
          ...N,
          defaultValues: u._defaultValues
        });
      }
    });
    return () => {
      _(), S(!o, d);
    };
  }, [
    u,
    s,
    o,
    f,
    b,
    S
  ]), E.useEffect(() => {
    p.current.isValid && u._setValid(!0);
  }, [u]), E.useMemo(() => n_(m, u, p.current, !1), [m, u]);
}
var wt = (n) => typeof n == "string", wd = (n, r, u, o, s) => wt(n) ? (o && r.watch.add(n), X(u, n, s)) : Array.isArray(n) ? n.map((f) => (o && r.watch.add(f), X(u, f, X(s, f)))) : (o && (r.watchAll = !0), u);
function ui(n) {
  const r = Ec(), { control: u = r, name: o, defaultValue: s, disabled: f, exact: d, compute: m } = n || {}, h = E.useRef(s), p = E.useRef(m), b = E.useRef(u), S = E.useRef(o);
  p.current = m;
  const _ = () => {
    const ge = u._getWatch(o, h.current);
    return p.current ? p.current(ge) : ge;
  }, [N, j] = E.useState(_), B = E.useRef(N), P = E.useCallback((ge) => {
    const we = wd(o, u._names, ge || u._formValues, !1, h.current);
    return p.current ? p.current(we) : we;
  }, [
    u._formValues,
    u._names,
    o
  ]), J = E.useCallback((ge) => {
    if (!f) {
      const we = wd(o, u._names, ge || u._formValues, !1, h.current);
      if (p.current) {
        const ne = p.current(we);
        zt(ne, B.current) || (j(ne), B.current = ne);
      } else
        j(we), B.current = we;
    }
  }, [
    u._formValues,
    u._names,
    f,
    o
  ]), { resyncIfNeeded: ee, snapshot: L } = zc(_), pe = E.useRef(J);
  pe.current = J;
  const te = E.useRef(P);
  te.current = P, Oc(() => {
    b.current !== u || !zt(S.current, o) ? (b.current = u, S.current = o, pe.current()) : ee(!f, () => te.current(), (we) => {
      const ne = Ce(we);
      j(ne), B.current = ne;
    });
    const ge = u._subscribe({
      name: o,
      formState: { values: !0 },
      exact: d,
      callback: (we) => {
        pe.current(we.values);
      }
    });
    return () => {
      ge(), L(!f, () => te.current());
    };
  }, [
    u,
    d,
    o,
    f,
    ee,
    L
  ]), E.useEffect(() => u._removeUnmounted());
  const K = b.current !== u, be = S.current, ve = E.useMemo(() => !K && !zt(be, o), [
    K,
    o,
    be
  ]);
  return (K || ve) && (h.current = s), !f && (K || ve) ? P() : N;
}
function _z(n) {
  const r = Ec(), { name: u, disabled: o, control: s = r, shouldUnregister: f, defaultValue: d, exact: m = !0 } = n, h = t_(s._names.array, u), p = ui({
    control: s,
    name: u,
    defaultValue: E.useMemo(() => {
      const te = X(s._formValues, u, X(s._defaultValues, u, d));
      return ze(te) ? hz(s, u) : te;
    }, [
      s,
      u,
      d
    ]),
    exact: m
  }), b = r_({
    control: s,
    name: u,
    exact: m
  }), S = E.useRef(n), _ = E.useRef(f), N = E.useRef(null), j = E.useRef(void 0), B = E.useRef(s.register(u, {
    ...n.rules,
    value: j.current === u && !X(s._fields, u) ? void 0 : p,
    ...Ft(n.disabled) ? { disabled: n.disabled } : {}
  }));
  j.current = u, S.current = n;
  const P = E.useMemo(() => Object.defineProperties({}, {
    invalid: {
      enumerable: !0,
      get: () => !!X(b.errors, u)
    },
    isDirty: {
      enumerable: !0,
      get: () => !!X(b.dirtyFields, u)
    },
    isTouched: {
      enumerable: !0,
      get: () => !!X(b.touchedFields, u)
    },
    isValidating: {
      enumerable: !0,
      get: () => !!X(b.validatingFields, u)
    },
    error: {
      enumerable: !0,
      get: () => X(b.errors, u)
    }
  }), [b, u]), J = E.useCallback((te) => {
    const K = Cd(te);
    return X(s._fields, u) || (B.current = s.register(u, {
      ...S.current.rules,
      value: K
    })), B.current.onChange({
      target: {
        value: Cd(te),
        name: u
      },
      type: za.CHANGE
    });
  }, [u, s]), ee = E.useCallback(() => {
    const te = X(s._formValues, u);
    return X(s._fields, u) || (B.current = s.register(u, {
      ...S.current.rules,
      value: te
    })), B.current.onBlur({
      target: {
        value: te,
        name: u
      },
      type: za.BLUR
    });
  }, [u, s]), L = E.useCallback((te) => {
    te && (N.current = {
      focus: () => Bt(te.focus) && te.focus(),
      select: () => Bt(te.select) && te.select(),
      setCustomValidity: (be) => Bt(te.setCustomValidity) && te.setCustomValidity(be),
      reportValidity: () => Bt(te.reportValidity) && te.reportValidity()
    });
    const K = X(s._fields, u);
    K && K._f && te && (K._f.ref = N.current, K._f._c = !0);
  }, [s._fields, u]), pe = E.useMemo(() => ({
    name: u,
    value: p,
    ...Ft(o) || b.disabled ? { disabled: b.disabled || o } : {},
    onChange: J,
    onBlur: ee,
    ref: L
  }), [
    u,
    o,
    b.disabled,
    J,
    ee,
    L,
    p
  ]);
  return E.useEffect(() => {
    if (_.current = f, s._options.shouldUnregister || f) {
      const te = Ce(X(f ? s._defaultValues : s._options.values || s._defaultValues, u, X(s._options.defaultValues, u, S.current.defaultValue)));
      Be(s._defaultValues, u, te), ze(X(s._formValues, u)) && Be(s._formValues, u, te);
    } else !h && !ze(S.current.defaultValue) && ze(X(s._defaultValues, u)) && (Be(s._defaultValues, u, Ce(S.current.defaultValue)), s._subjects.state.next({ defaultValues: s._defaultValues }));
  }, [
    s,
    u,
    h,
    f
  ]), E.useEffect(() => {
    B.current = s.register(u, {
      ...S.current.rules,
      ...Ft(S.current.disabled) ? { disabled: S.current.disabled } : {}
    });
    const te = (K, be) => {
      const ve = X(s._fields, K);
      ve && ve._f && (ve._f.mount = be, ve._f._c = be);
    };
    if (te(u, !0), !h && s.register(u, {
      ...S.current.rules,
      ...Ft(S.current.disabled) ? { disabled: S.current.disabled } : {}
    }), N.current) {
      const K = X(s._fields, u);
      K && K._f && (K._f.ref = N.current);
    }
    return () => {
      const K = s._options.shouldUnregister || _.current;
      (h ? K && !s._state.action : K) ? s.unregister(u) : te(u, !1);
    };
  }, [
    u,
    s,
    h
  ]), E.useEffect(() => {
    s._setDisabledField({
      disabled: o,
      name: u
    });
  }, [
    o,
    u,
    s
  ]), E.useMemo(() => ({
    field: pe,
    formState: b,
    fieldState: P
  }), [
    pe,
    b,
    P
  ]);
}
var di = (n) => n.render(_z(n)), na = () => typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (n) => {
  const r = Math.random() * 16 | 0;
  return (n === "x" ? r : r & 3 | 8).toString(16);
}), od = (n, r, u = {}) => u.shouldFocus || ze(u.shouldFocus) ? u.focusName || `${n}.${ze(u.focusIndex) ? r : u.focusIndex}.` : "", Kl = (n) => ({
  isOnSubmit: !n || n === yn.onSubmit,
  isOnBlur: n === yn.onBlur,
  isOnChange: n === yn.onChange,
  isOnAll: n === yn.all,
  isOnTouch: n === yn.onTouched
}), ec = (n, r, u) => {
  if (u) return !1;
  if (r.watchAll || r.watch.has(n)) return !0;
  for (const o of r.watch) if (n.startsWith(o) && n.charAt(o.length) === ".") return !0;
  return !1;
}, Lr = (n, r, u) => {
  var o;
  for (const s of u || Object.keys(n)) {
    if (s === "_f") continue;
    const f = u ? X(n, s) : n[s];
    if (f) {
      const { _f: d } = f;
      if (d) {
        const m = (o = d.refs) === null || o === void 0 ? void 0 : o.find((h) => !h.disabled);
        if (m && r(m, d.name)) return !0;
        if (d.ref && r(d.ref, d.name)) return !0;
        if (Lr(f, r)) return !0;
      } else if ((Xe(f) || Array.isArray(f)) && Lr(f, r))
        return !0;
    }
  }
}, ic = (n, r, u) => {
  const o = X(n, u), s = Array.isArray(o) ? o : [];
  return Be(s, fi, X(r[u], fi, r[u])), Be(n, u, s), n;
}, ft = (n) => Xe(n) && !Object.keys(n).length, oc = (n) => {
  if (!mv) return !1;
  const r = n ? n.ownerDocument : 0;
  return n instanceof (r && r.defaultView ? r.defaultView.HTMLElement : HTMLElement);
}, Ac = (n) => n.type === "radio", cc = (n) => n instanceof RegExp, pv = (n, r, u, o, s) => r ? {
  ...u[n],
  types: {
    ...u[n] && u[n].types ? u[n].types : {},
    [o]: s || !0
  }
} : {}, up = {
  value: !1,
  isValid: !1
}, ip = {
  value: !0,
  isValid: !0
}, l_ = (n) => {
  if (!Array.isArray(n)) return up;
  if (n.length > 1) {
    const u = n.filter((o) => o && o.checked && !o.disabled).map((o) => o.value);
    return {
      value: u,
      isValid: !!u.length
    };
  }
  const r = n[0];
  return !r || !r.checked || r.disabled ? up : !r.attributes || !("value" in r.attributes) || ze(r.value) || r.value === "" ? ip : {
    value: r.value,
    isValid: !0
  };
}, op = {
  isValid: !1,
  value: null
}, u_ = (n) => Array.isArray(n) ? n.reduce((r, u) => u && u.checked && !u.disabled ? {
  isValid: !0,
  value: u.value
} : r, op) : op;
function cp(n, r, u = "validate") {
  if (wt(n) || Array.isArray(n) && n.length && n.every(wt) || Ft(n) && !n) return {
    type: u,
    message: wt(n) ? n : "",
    ref: r
  };
}
var Yl = (n) => Xe(n) && !cc(n) ? n : {
  value: n,
  message: ""
}, Dd = async (n, r, u, o, s, f) => {
  const { ref: d, refs: m, required: h, maxLength: p, minLength: b, min: S, max: _, pattern: N, validate: j, name: B, valueAsNumber: P, mount: J, _c: ee } = n._f, L = X(u, B);
  if (!J || r.has(B)) return {};
  const pe = m ? m[0] : d, te = (re) => {
    if (s && pe.reportValidity) {
      const se = Ft(re) ? "" : re || "";
      m ? m.forEach((Y) => Bt(Y.setCustomValidity) && Y.setCustomValidity(se)) : pe.setCustomValidity(se), pe.reportValidity();
    }
  }, K = {}, be = !ee && Ac(d), ve = !ee && eu(d), ge = be || ve, we = (P || Sc(d)) && ze(d.value) && ze(L) || oc(d) && d.value === "" && !ee || L === "" || Array.isArray(L) && !L.length, ne = pv.bind(null, B, o, K), le = (re, se, Y, me = Rt.maxLength, de = Rt.minLength) => {
    const Re = re ? se : Y;
    K[B] = {
      type: re ? me : de,
      message: Re,
      ref: d,
      ...ne(re ? me : de, Re)
    };
  };
  if (f ? !Array.isArray(L) || !L.length : h && (!ge && (we || dt(L)) || Ft(L) && !L || ve && !l_(m).isValid || be && !u_(m).isValid)) {
    const { value: re, message: se } = wt(h) ? {
      value: !!h,
      message: h
    } : Yl(h);
    if (re && (K[B] = {
      type: Rt.required,
      message: se,
      ref: pe,
      ...ne(Rt.required, se)
    }, !o))
      return te(se), K;
  }
  if (!we && (!dt(S) || !dt(_))) {
    let re, se;
    const Y = Yl(_), me = Yl(S);
    if (!dt(L) && !$r(L) && !isNaN(L)) {
      const de = !ee && d.valueAsNumber || L && +L;
      dt(Y.value) || (re = de > Y.value), dt(me.value) || (se = de < me.value);
    } else {
      const de = !ee && d.valueAsDate || new Date(L), Re = (Lt) => /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).toDateString() + " " + Lt), ke = d.type == "time", vt = d.type == "week";
      wt(Y.value) && L && (re = ke ? Re(L) > Re(Y.value) : vt ? L > Y.value : de > new Date(Y.value)), wt(me.value) && L && (se = ke ? Re(L) < Re(me.value) : vt ? L < me.value : de < new Date(me.value));
    }
    if ((re || se) && (le(!!re, Y.message, me.message, Rt.max, Rt.min), !o))
      return te(K[B].message), K;
  }
  if ((!dt(p) || !dt(b)) && !we && (wt(L) || f && Array.isArray(L))) {
    const re = Yl(p), se = Yl(b), Y = !dt(re.value) && L.length > +re.value, me = !dt(se.value) && L.length < +se.value;
    if ((Y || me) && (le(Y, re.message, se.message), !o))
      return te(K[B].message), K;
  }
  if (N && !we && wt(L)) {
    const { value: re, message: se } = Yl(N);
    if (cc(re) && !L.match(re) && (K[B] = {
      type: Rt.pattern,
      message: se,
      ref: d,
      ...ne(Rt.pattern, se)
    }, !o))
      return te(se), K;
  }
  if (j) {
    if (Bt(j)) {
      const re = cp(await j(L, u), pe);
      if (re && (K[B] = {
        ...re,
        ...ne(Rt.validate, re.message)
      }, !o))
        return te(re.message), K;
    } else if (Xe(j)) {
      let re = {};
      for (const se in j) {
        if (!ft(re) && !o) break;
        const Y = cp(await j[se](L, u), pe, se);
        Y && (re = {
          ...Y,
          ...ne(se, Y.message)
        }, o || te(Y.message), o && (K[B] = re));
      }
      if (!ft(re) && (K[B] = {
        ref: pe,
        ...re
      }, !o))
        return K;
    }
  }
  const ie = K[B];
  return te(ie ? ie.message : !0), K;
}, Dn = (n) => Array.isArray(n) ? n : [n], cd = (n, r) => [...n, ...Dn(r)], Qo = (n) => Array.isArray(n) ? n.map(() => {
}) : void 0;
function sd(n, r, u) {
  return [
    ...n.slice(0, r),
    ...Dn(u),
    ...n.slice(r)
  ];
}
var fd = (n, r, u) => Array.isArray(n) ? (ze(n[u]) && (n[u] = void 0), n.splice(u, 0, n.splice(r, 1)[0]), n) : [], dd = (n, r) => [...Dn(r), ...Dn(n)], gv = (n) => Array.isArray(n) ? n.filter(Boolean) : [];
function bz(n, r) {
  let u = 0;
  const o = [...n];
  for (const s of r)
    o.splice(s - u, 1), u++;
  return gv(o).length ? o : [];
}
var vd = (n, r) => ze(r) ? [] : bz(n, [...new Set(Dn(r))].sort((u, o) => u - o)), md = (n, r, u) => {
  [n[r], n[u]] = [n[u], n[r]];
};
function Sz(n, r) {
  const u = r.length - 1;
  let o = 0;
  for (; o < u; ) {
    if (dt(n)) {
      n = void 0;
      break;
    }
    n = n[r[o]], o++;
  }
  return n;
}
function Ez(n) {
  for (const r in n) if (n.hasOwnProperty(r) && !ze(n[r])) return !1;
  return !0;
}
function it(n, r) {
  if (!Xe(n) && !Array.isArray(n)) return n;
  if (wt(r) && Object.prototype.hasOwnProperty.call(n, r))
    return delete n[r], n;
  const u = Array.isArray(r) ? r : bi(r) ? [r] : tu(r);
  if (u.some((d) => hv.includes(String(d)))) return n;
  const o = u.length === 1 ? n : Sz(n, u), s = u.length - 1, f = u[s];
  return o && (Xe(o) || Array.isArray(o)) && delete o[f], s !== 0 && (Xe(o) && ft(o) || Array.isArray(o) && Ez(o)) && it(n, u.slice(0, -1)), n;
}
var sp = (n, r, u) => (n[r] = u, n);
function i_(n) {
  const r = Ec(), { control: u = r, name: o, keyName: s = "id", disabled: f, shouldUnregister: d, rules: m } = n, h = () => u._getFieldArray(o), [p, b] = E.useState(h), S = E.useRef(u._getFieldArray(o).map(na)), _ = E.useRef(!1), { resyncIfNeeded: N, snapshot: j } = zc(h), B = E.useRef(u), P = E.useRef(o), J = E.useRef({
    control: u,
    name: o,
    rules: m
  });
  f || u._names.array.add(o), E.useMemo(() => {
    !f && p && ((m || J.current.rules && J.current.control === u && J.current.name === o) && u.register(o, m), J.current = {
      control: u,
      name: o,
      rules: m
    });
  }, [
    u,
    o,
    p,
    m,
    f
  ]), Oc(() => {
    if (f) return;
    if (B.current === u && P.current === o) N(!0, h, (le) => {
      b(le), S.current = le.map(na);
    });
    else {
      B.current = u, P.current = o;
      const le = h();
      zt(p, le) || (b(le), S.current = le.map(na)), j(!0, h);
    }
    const ne = u._subjects.array.subscribe({ next: ({ values: le, name: ie }) => {
      if (ie === o || !ie) {
        const re = X(le, o);
        Array.isArray(re) ? (b(re), S.current = re.map(na)) : ie || (b([]), S.current = []);
      }
    } }).unsubscribe;
    return () => {
      ne(), j(!0, h);
    };
  }, [
    u,
    o,
    f,
    N,
    j
  ]);
  const ee = E.useCallback((ne) => {
    _.current = !0, u._setFieldArray(o, ne);
  }, [u, o]), L = (ne, le) => {
    if (f) return;
    const ie = Dn(Ce(ne)), re = cd(u._getFieldArray(o), ie);
    u._names.focus = od(o, re.length - 1, le), S.current = cd(S.current, ie.map(na)), ee(re), b(re), u._setFieldArray(o, re, cd, { argA: Qo(ne) });
  }, pe = (ne, le) => {
    if (f) return;
    const ie = Dn(Ce(ne)), re = dd(u._getFieldArray(o), ie);
    u._names.focus = od(o, 0, le), S.current = dd(S.current, ie.map(na)), ee(re), b(re), u._setFieldArray(o, re, dd, { argA: Qo(ne) });
  }, te = (ne) => {
    if (f) return;
    const le = vd(u._getFieldArray(o), ne);
    S.current = vd(S.current, ne), ee(le), b(le), !Array.isArray(X(u._fields, o)) && Be(u._fields, o, void 0), u._setFieldArray(o, le, vd, { argA: ne });
  }, K = (ne, le, ie) => {
    if (f) return;
    const re = Dn(Ce(le)), se = sd(u._getFieldArray(o), ne, re);
    u._names.focus = od(o, ne, ie), S.current = sd(S.current, ne, re.map(na)), ee(se), b(se), u._setFieldArray(o, se, sd, {
      argA: ne,
      argB: Qo(le)
    });
  }, be = (ne, le) => {
    if (f) return;
    const ie = u._getFieldArray(o);
    md(ie, ne, le), md(S.current, ne, le), ee(ie), b(ie), u._setFieldArray(o, ie, md, {
      argA: ne,
      argB: le
    }, !1);
  }, ve = (ne, le) => {
    if (f) return;
    const ie = u._getFieldArray(o);
    fd(ie, ne, le), fd(S.current, ne, le), ee(ie), b(ie), u._setFieldArray(o, ie, fd, {
      argA: ne,
      argB: le
    }, !1);
  }, ge = (ne, le) => {
    if (f) return;
    const ie = Ce(le), re = sp(u._getFieldArray(o), ne, ie);
    S.current = [...re].map((se, Y) => !se || Y === ne ? na() : S.current[Y]), ee(re), b([...re]), u._setFieldArray(o, re, sp, {
      argA: ne,
      argB: Qo(le)
    });
  }, we = (ne) => {
    if (f) return;
    const le = Dn(Ce(ne));
    S.current = le.map(na), ee([...le]), b([...le]), u._setFieldArray(o, [...le], (ie) => Array.isArray(ie) ? ie.slice(0, le.length) : ie, {});
  };
  return E.useEffect(() => {
    if (f) {
      u._state.actionArrayLengths.delete(o);
      return;
    }
    u._state.action = !1, u._state.actionArrayLengths.delete(o), ec(o, u._names) && u._subjects.state.next({ ...u._formState });
    const ne = Kl(u._options.mode), le = Kl(u._options.reValidateMode);
    if (_.current && (!ne.isOnSubmit || u._formState.isSubmitted) && !(u._formState.isSubmitted && le.isOnSubmit) && (!ne.isOnBlur || u._formState.isSubmitted && le.isOnChange)) {
      const ie = X(u._formValues, o);
      if (u._options.resolver) u._runSchema([o]).then((re) => {
        if (u._updateIsValidating([o]), ie !== X(u._formValues, o)) return;
        const se = X(re.errors, o);
        zt(X(u._formState.errors, o), se, !0) || (se ? Xe(se) && !Object.keys(se).some((Y) => !Number.isNaN(+Y)) ? ic(u._formState.errors, { [o]: se }, o) : Be(u._formState.errors, o, se) : it(u._formState.errors, o), u._formState.errors = { ...u._formState.errors }, u._subjects.state.next({ errors: u._formState.errors }));
      });
      else {
        const re = X(u._fields, o);
        re && re._f && Dd(re, u._names.disabled, u._formValues, u._options.criteriaMode === yn.all, u._options.shouldUseNativeValidation, !0).then((se) => {
          if (ie === X(u._formValues, o))
            if (!ft(se))
              ic(u._formState.errors, se, o), u._formState.errors = { ...u._formState.errors }, u._subjects.state.next({ errors: u._formState.errors });
            else {
              const Y = X(u._formState.errors, o);
              Y && Y[fi] && (it(u._formState.errors, `${o}.${fi}`), u._formState.errors = { ...u._formState.errors }, u._subjects.state.next({ errors: u._formState.errors }));
            }
        });
      }
    }
    _.current && u._subjects.state.next({
      name: o,
      values: Ce(u._formValues)
    }), u._names.focus && Lr(u._fields, (ie, re) => {
      if (u._names.focus && re.startsWith(u._names.focus) && ie.focus)
        return ie.focus(), 1;
    }), u._names.focus = "", u._setValid(), _.current = !1;
  }, [
    p,
    o,
    u,
    f
  ]), E.useEffect(() => (f || ze(X(u._formValues, o)) && u._setFieldArray(o), () => {
    if (u._state.actionArrayLengths.delete(o), u._state.actionArrayLengths.size || (u._state.action = !1), f) return;
    const ne = !(u._options.shouldUnregister || d), le = (ie, re) => {
      const se = X(u._fields, ie);
      se && se._f && (se._f.mount = re);
    };
    _.current && ne && u._subjects.state.next({
      name: o,
      values: Ce(u._formValues)
    }), !(!ne && u._state.action && [...u._state.actionArrayLengths.keys()].some((ie) => o.startsWith(ie + "."))) && (ne ? le(o, !1) : u.unregister(o));
  }), [
    o,
    u,
    s,
    d,
    f
  ]), {
    swap: E.useCallback(be, [
      ee,
      o,
      u,
      f
    ]),
    move: E.useCallback(ve, [
      ee,
      o,
      u,
      f
    ]),
    prepend: E.useCallback(pe, [
      ee,
      o,
      u,
      f
    ]),
    append: E.useCallback(L, [
      ee,
      o,
      u,
      f
    ]),
    remove: E.useCallback(te, [
      ee,
      o,
      u,
      f
    ]),
    insert: E.useCallback(K, [
      ee,
      o,
      u,
      f
    ]),
    update: E.useCallback(ge, [
      ee,
      o,
      u,
      f
    ]),
    replace: E.useCallback(we, [
      ee,
      o,
      u,
      f
    ]),
    fields: E.useMemo(() => p.map((ne, le) => ({
      ...ne,
      ...Ft(f) ? { disabled: f } : {},
      [s]: S.current[le] || na()
    })), [
      p,
      s,
      f
    ])
  };
}
var fp = () => {
  let n = /* @__PURE__ */ new Set(), r = 0;
  return {
    get observers() {
      return Array.from(n);
    },
    next: (f) => {
      const d = n;
      r++;
      for (const m of d) m.next && m.next(f);
      d === n && r--;
    },
    subscribe: (f) => (n.add(f), { unsubscribe: () => {
      r && (n = new Set(n), r = 0), n.delete(f);
    } }),
    unsubscribe: () => {
      n = /* @__PURE__ */ new Set(), r = 0;
    }
  };
};
function o_(n, r) {
  const u = Array.isArray(n) ? [] : {};
  for (const o in n) if (Object.prototype.hasOwnProperty.call(n, o)) {
    const s = n[o], f = r[o];
    s && (Xe(s) || Array.isArray(s)) && f ? u[o] = o_(s, f) : n[o] && (u[o] = f);
  }
  return u;
}
var dp = (n, r) => n !== null && vv(n) && Object.prototype.hasOwnProperty.call(n, r), hd = (n, r) => {
  if (!r) return !1;
  let u = n;
  for (const o of bi(r) ? [r] : tu(r)) {
    if (!dp(u, o)) return dp(n, r);
    u = u[o];
  }
  return !0;
}, _v = (n) => n.type === "select-multiple", Oz = (n) => {
  const r = [...n.options];
  return !n.multiple && n.size < 2 && !r.some((u) => u.defaultSelected) ? n.selectedIndex !== r.findIndex((u) => {
    var o;
    return !u.disabled && !(!((o = u.parentElement) === null || o === void 0) && o.matches("optgroup[disabled]"));
  }) : r.some((u) => u.selected !== u.defaultSelected);
}, zz = (n) => eu(n) ? n.checked !== n.defaultChecked : n.type === "select-one" || _v(n) ? Oz(n) : !Ac(n) && n.type !== "range" && n.type !== "color" && "defaultValue" in n && n.value !== n.defaultValue, Az = (n) => Ac(n) || eu(n), yd = (n) => oc(n) && n.isConnected;
function vp(n) {
  return Array.isArray(n) || Xe(n);
}
function c_(n, r, u = "", o = []) {
  for (const s in n) {
    const f = u ? `${u}.${s}` : s, d = n[s];
    vp(d) && vp(X(r, f)) ? c_(d, r, f, o) : d && o.push(f);
  }
  return o;
}
var Tz = (n) => {
  for (const r in n) if (Bt(n[r])) return !0;
  return !1;
};
function s_(n) {
  return Array.isArray(n) || Xe(n) && !Tz(n);
}
function f_(n) {
  return !!(n && "_f" in n);
}
function d_(n) {
  return Array.isArray(n) ? !n.some((r) => !ze(r)) : !Object.keys(n).length;
}
function xd(n, r) {
  Array.isArray(n) ? n[r] = void 0 : delete n[r];
}
function Md(n, r = {}, u) {
  for (const o in n) {
    const s = n[o], f = u && u[o];
    s_(s) && (!Array.isArray(s) || !f_(f)) ? (r[o] = Array.isArray(s) ? [] : {}, Md(s, r[o], f), d_(r[o]) && xd(r, o)) : ze(s) || (r[o] = !0);
  }
  return r;
}
function Oa(n, r, u, o) {
  u || (u = Md(r, Array.isArray(dt(r) ? n : r) ? [] : {}, o));
  for (const s in n) {
    const f = n[s], d = o && o[s];
    s_(f) && (!Array.isArray(f) || !f_(d)) ? (ze(r) || Rd(u[s]) ? u[s] = Md(f, Array.isArray(f) ? [] : {}, d) : Oa(f, dt(r) ? {} : r[s], u[s], d), d_(u[s]) && xd(u, s)) : zt(f, dt(r) ? void 0 : r[s]) ? xd(u, s) : u[s] = !0;
  }
  return u;
}
var Nz = (n, r) => {
  const u = r.split("."), o = [];
  let s = u[0];
  for (let f = 1; f < u.length; s += "." + u[f++]) !isNaN(+u[f]) && n.has(s) && o.push(`${s}.${u[f]}`);
  return o;
}, jd = (n, { valueAsNumber: r, valueAsDate: u, setValueAs: o }) => ze(n) ? n : r ? n === "" ? NaN : n && +n : u && wt(n) ? new Date(n) : o ? o(n) : n;
function mp(n) {
  const r = n.ref;
  return Sc(r) ? r.files : Ac(r) ? u_(n.refs).value : _v(r) ? [...r.selectedOptions].filter((u) => {
    var o;
    return !u.disabled && !(!((o = u.closest) === null || o === void 0) && o.call(u, "optgroup[disabled]"));
  }).map(({ value: u }) => u) : eu(r) ? l_(n.refs).value : jd(r.value, n);
}
var Cz = (n, r, u, o) => {
  const s = {};
  for (const f of n) {
    const d = X(r, f);
    d && Be(s, f, Ce(d._f));
  }
  return {
    criteriaMode: u,
    names: [...n],
    fields: s,
    shouldUseNativeValidation: o
  };
}, Gl = (n) => ze(n) ? n : cc(n) ? n.source : Xe(n) ? cc(n.value) ? n.value.source : n.value : n, hp = "AsyncFunction", Rz = (n) => {
  if (!n || !n.validate) return !1;
  if (Bt(n.validate)) return n.validate.constructor.name === hp;
  if (Xe(n.validate)) {
    for (const r in n.validate) if (n.validate[r].constructor.name === hp) return !0;
  }
  return !1;
}, wz = (n) => n.mount && (n.required || !ze(n.required) && n.required !== !1 || !ze(n.min) || !ze(n.max) || !ze(n.maxLength) || !ze(n.minLength) || n.pattern || n.validate);
function yp(n, r, u) {
  const o = X(n, u);
  if (o && (o.type || o.message) || Array.isArray(o)) return {
    error: o,
    name: u
  };
  const s = u.split(".");
  for (; s.length; ) {
    const f = s.join("."), d = X(r, f), m = X(n, f);
    if (d && !Array.isArray(d) && u !== f) return { name: u };
    if (m && m.type) return {
      name: f,
      error: m
    };
    if (m && m.root && m.root.type) return {
      name: `${f}.root`,
      error: m.root
    };
    s.pop();
  }
  return { name: u };
}
var Dz = (n, r, u) => {
  const o = Object.keys(n).filter((s) => s !== "name");
  return !o.length || u && o.length >= Object.keys(r).length || o.find((s) => r[s] === (!u || yn.all));
}, pp = (n, r, u) => u ? n === r || n.startsWith(r + ".") : n.startsWith(r) || r.startsWith(n), gp = (n, r, u) => {
  if (!n || !r || n === r) return !0;
  if (!Array.isArray(n)) return pp(n, r, u);
  for (const o of n) if (o && pp(o, r, u)) return !0;
  return !1;
}, xz = (n, r, u, o, s) => s.isOnAll ? !1 : !u && s.isOnTouch ? !(r || n) : (u ? o.isOnBlur : s.isOnBlur) ? !n : (u ? o.isOnChange : s.isOnChange) ? n : !0, Mz = (n, r) => {
  const u = X(n, r);
  !gv(u).length && !(u && u.root) && it(n, r);
}, tc = {
  mode: yn.onSubmit,
  reValidateMode: yn.onChange,
  shouldFocusError: !0
}, jz = (n, r) => {
  for (const u in n) delete n[u];
  Object.assign(n, r);
}, v_ = {
  submitCount: 0,
  isDirty: !1,
  isReady: !1,
  isValidating: !1,
  isSubmitted: !1,
  isSubmitting: !1,
  isSubmitSuccessful: !1,
  isValid: !1,
  touchedFields: {},
  dirtyFields: {},
  validatingFields: {}
};
function Uz(n = {}) {
  let r = {
    ...tc,
    ...n
  }, u = {
    ...Ce(v_),
    isLoading: Bt(r.defaultValues),
    errors: Ce(r.errors) || {},
    disabled: r.disabled || !1
  }, o = {}, s = Xe(r.defaultValues) || Xe(r.values) ? Ce(r.defaultValues || r.values) || {} : {}, f = r.shouldUnregister ? {} : Ce(s), d = {
    action: !1,
    actionArrayLengths: /* @__PURE__ */ new Map(),
    mount: !1,
    watch: !1,
    keepIsValid: !1
  }, m = !1, h = {
    mount: /* @__PURE__ */ new Set(),
    disabled: /* @__PURE__ */ new Set(),
    unMount: /* @__PURE__ */ new Set(),
    array: /* @__PURE__ */ new Set(),
    watch: /* @__PURE__ */ new Set(),
    registerName: /* @__PURE__ */ new Set()
  };
  const p = {}, b = {}, S = /* @__PURE__ */ new Set();
  let _ = Kl(r.mode), N = Kl(r.reValidateMode);
  const j = {
    isDirty: !1,
    dirtyFields: !1,
    validatingFields: !1,
    touchedFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1
  }, B = { ...j }, P = {}, J = (...g) => g.some((z) => B[z] || P[z]), ee = (g) => {
    for (const z of S) if (gp(z.name, g, z.exact)) return !0;
    return !1;
  }, L = {
    array: fp(),
    state: fp()
  };
  let pe = 0, te = 0, K = 0, be = 0;
  const ve = {};
  let ge = r.criteriaMode === yn.all;
  const we = (g, z) => (C) => {
    clearTimeout(b[g]), b[g] = setTimeout(z, C);
  }, ne = (g) => {
    clearTimeout(b[g]), delete b[g], delete p[g];
  }, le = (g) => {
    ne(g);
    const z = `${g}.`;
    for (const C of Object.keys(p)) C.startsWith(z) && ne(C);
  }, ie = async (g) => {
    if (!d.keepIsValid && !r.disabled && (J("isValid") || g)) {
      const z = ++pe, C = K;
      let V;
      if (r.resolver ? (V = ft((await he()).errors), z === pe && se()) : V = await De({
        fields: o,
        onlyCheckValid: !0,
        eventType: za.VALID
      }), z !== pe) return;
      if (C !== K) return ie(g);
      V !== u.isValid && L.state.next({ isValid: V });
    }
  }, re = (g, z) => {
    const C = [...g];
    if (!C.some((Z) => Z && (z ? X(u.validatingFields, Z) !== !0 : hd(u.validatingFields, Z)))) return;
    const V = Ce(u.validatingFields);
    for (const Z of C) Z && (z ? Be(V, Z, !0) : it(V, Z));
    zt(u.validatingFields, V) || (u.validatingFields = V);
  }, se = (g, z) => {
    !r.disabled && J("isValidating", "validatingFields") && (re(g || h.mount, z), L.state.next({
      validatingFields: u.validatingFields,
      isValidating: !ft(u.validatingFields)
    }));
  }, Y = () => {
    u.dirtyFields = Oa(s, f, void 0, o);
  }, me = (g, z = [], C, V, Z = !0, Q = !0) => {
    if (V && C && !r.disabled) {
      d.action = !0, d.keepIsValid = !1;
      const F = X(o, g), G = F && F._f, W = G ? Object.assign([], F) : F;
      if (d.actionArrayLengths.has(g) || d.actionArrayLengths.set(g, Array.isArray(W) ? W.length : 0), Q && Array.isArray(W)) {
        const pt = C(W, V.argA, V.argB) || W;
        G ? Be(o, g, {
          ...pt,
          _f: G
        }) : Z && Be(o, g, pt);
      }
      const ce = X(u.errors, g);
      if (Q && Array.isArray(ce)) {
        const pt = ce.root, gt = C(ce, V.argA, V.argB) || ce;
        pt && (gt.root = pt), Z && Be(u.errors, g, gt), Mz(u.errors, g), u.errors = { ...u.errors };
      }
      const Ae = X(u.touchedFields, g), He = Q && Array.isArray(Ae);
      if (He) {
        const pt = C(Ae, V.argA, V.argB);
        Z && Be(u.touchedFields, g, pt);
      }
      const lt = X(u.dirtyFields, g);
      if (Q && Array.isArray(lt)) {
        const pt = C(lt, V.argA, V.argB) || lt;
        Z && Be(u.dirtyFields, g, pt);
      }
      J("dirtyFields") ? Y() : m = !0, L.state.next({
        name: g,
        isDirty: ue(g, z),
        dirtyFields: u.dirtyFields,
        ...He && { touchedFields: u.touchedFields },
        errors: u.errors,
        isValid: u.isValid
      });
    } else Be(f, g, z);
  }, de = (g, z) => {
    Be(u.errors, g, z), u.errors = { ...u.errors }, L.state.next({ errors: u.errors });
  }, Re = (g) => {
    Object.keys(p).forEach(ne);
    const z = !ft(g);
    u.errors = Ce(g), L.state.next({
      errors: u.errors,
      ...z ? { isValid: !1 } : {}
    }), !z && d.mount && ie();
  }, ke = (g) => bi(g) ? [g] : tu(g), vt = (g) => {
    const z = ke(g);
    let C = f, V = s;
    for (let Z = 0; Z < z.length - 1; Z++) {
      const Q = z[Z];
      if (C = dt(C) ? C : C[Q], V = dt(V) ? V : V[Q], C === null && V !== null) return !0;
    }
    return !1;
  }, Lt = (g) => {
    if (!d.actionArrayLengths.size) return !1;
    const z = ke(g);
    let C = f, V = "", Z = -1, Q = 0;
    for (let F = 0; F < z.length; F++) {
      if (dt(C)) return !1;
      const G = z[F];
      if (V = V ? `${V}.${G}` : G, Array.isArray(C) && +G >= C.length) return Z === -1 ? !1 : F === Z ? +G < Q : !0;
      if (d.actionArrayLengths.has(V) && (Z = F + 1, Q = d.actionArrayLengths.get(V)), C = C[G], ze(C) && Z !== -1 && F > Z && +z[Z] < Q) return !0;
    }
    return !1;
  }, qn = (g) => {
    let z = f;
    for (const C of ke(g)) {
      if (Array.isArray(z) && +C >= z.length) return !0;
      z = z && z[C];
    }
    return !1;
  }, Kt = (g, z, C, V) => {
    const Z = X(o, g);
    if (Z) {
      if (vt(g) || Lt(g)) return;
      const Q = ze(X(f, g)), F = X(f, g, ze(C) ? X(s, g) : C), G = !!V && !u.isReady && zz(V);
      if (ze(F) || V && V.defaultChecked || G || z) {
        const W = z ? F : mp(Z._f);
        (!ze(W) || !qn(g)) && (J("dirtyFields") && !zt(X(f, g), W) && (m = !0), Be(f, g, W), G && T(g, W));
      } else fr(g, F);
      d.mount && !d.action && (r.resolver && J("isValidating", "validatingFields") ? Promise.resolve().then(() => ie()) : ie(), Q && u.isDirty && J("isDirty") && (ue() || (u.isDirty = !1, L.state.next({ ...u }))), r.shouldUnregister && Q && !ze(X(f, g)) && ec(g, h) && (d.watch = !0));
    }
  }, T = (g, z, C, V, Z) => {
    let Q = !1, F = !1;
    const G = { name: g };
    if (!r.disabled || V === !0) {
      if (!C || V) {
        const W = zt(X(s, g), z);
        if (J("isDirty") && (F = u.isDirty, u.isDirty = G.isDirty = !W || ue(), Q = F !== G.isDirty), F = !!X(u.dirtyFields, g), W) it(u.dirtyFields, g);
        else {
          const Ae = X(s, g), He = X(o, g), lt = !(He && He._f) && (Xe(Ae) || Array.isArray(Ae)) ? Oa(Ae, z, void 0, He) : !0;
          Be(u.dirtyFields, g, lt);
        }
        let ce = !1;
        if (m || W && (J("isDirty") ? u.isDirty : ue())) {
          m = !1;
          const Ae = Oa(s, f, void 0, o);
          zt(u.dirtyFields, Ae) || (ce = !0, jz(u.dirtyFields, Ae));
        }
        G.dirtyFields = u.dirtyFields, Q = Q || J("dirtyFields") && (ce || F !== !W);
      }
      if (C) {
        const W = hd(u.touchedFields, g) ? X(u.touchedFields, g) : void 0;
        W || (Be(u.touchedFields, g, C), G.touchedFields = u.touchedFields, Q = Q || J("touchedFields") && W !== C);
      }
      Q && Z && L.state.next(G);
    }
    return Q ? G : {};
  }, I = (g, z, C, V) => {
    const Z = X(u.errors, g), Q = J("isValid") && Ft(z) && u.isValid !== z;
    if (r.delayError && C ? (p[g] = we(g, () => de(g, C)), p[g](r.delayError)) : (ne(g), C ? Be(u.errors, g, C) : it(u.errors, g), u.errors = { ...u.errors }), (C ? !zt(Z, C, !0) : Z) || !ft(V) || Q) {
      const F = {
        ...V,
        ...Q && Ft(z) ? { isValid: z } : {},
        errors: u.errors,
        name: g
      };
      L.state.next(F);
    }
  }, he = async (g) => (se(g, !0), await r.resolver(f, r.context, Cz(g || h.mount, o, r.criteriaMode, r.shouldUseNativeValidation))), Se = async (g) => {
    const z = K, C = be, V = g ? g.filter((Q) => X(o, Q)) : [], { errors: Z } = await he(g);
    if (z !== K) return Z;
    if (se(g), g) {
      for (const Q of g) {
        if (V.includes(Q) && (!X(o, Q) || ve[Q] > C)) {
          it(Z, Q);
          continue;
        }
        const F = X(Z, Q);
        le(Q);
        const G = h.array.has(Q) && Xe(F) && !Object.keys(F).some((Ae) => !Number.isNaN(Number(Ae))), W = X(o, Q), ce = Xe(W) && Object.keys(W).some((Ae) => Ae !== "_f");
        G ? ic(u.errors, { [Q]: F }, Q) : F && (F.type || F.message) || Array.isArray(F) || Xe(F) && ce ? Be(u.errors, Q, F) : it(u.errors, Q);
      }
      u.errors = { ...u.errors };
    } else
      Object.keys(p).forEach(ne), u.errors = Z;
    return Z;
  }, Ue = async ({ name: g, eventType: z, onlyCheckValid: C }) => {
    if (r.validate) {
      const V = K, Z = ++te, Q = await r.validate({
        formValues: f,
        formState: u,
        name: g,
        eventType: z
      });
      if (V !== K || z !== za.SUBMIT && Z !== te) return !0;
      if (C && (Xe(Q) ? Object.values(Q).some(Boolean) : wt(Q) || !Q)) return !1;
      if (Xe(Q)) {
        let F = !0;
        Da(Ql);
        for (const G in Q) {
          const W = Q[G];
          W && (F = !1, ia(`${Ql}.${G}`, {
            message: wt(W.message) ? W.message : "",
            type: W.type || Rt.validate
          }));
        }
        return F;
      } else return wt(Q) || !Q ? (Da(Ql), ia(Ql, {
        message: Q || "",
        type: Rt.validate
      }), !1) : (Da(Ql), !0);
    }
    return !0;
  }, De = async ({ fields: g, onlyCheckValid: z, name: C, eventType: V, context: Z = {
    valid: !0,
    runRootValidation: !1
  } }) => {
    const Q = K;
    if (r.validate && !Z.runRootValidation && (Z.runRootValidation = !0, !await Ue({
      name: C,
      eventType: V,
      onlyCheckValid: z
    }) && (Z.valid = !1, z)))
      return Z.valid;
    for (const F in g) {
      const G = g[F];
      if (G) {
        const { _f: W, ...ce } = G;
        if (W) {
          const Ae = h.array.has(W.name), He = G._f && Rz(G._f), lt = J("isValidating", "validatingFields");
          He && lt && se([W.name], !0);
          const pt = be, gt = await Dd(G, h.disabled, f, ge, r.shouldUseNativeValidation && !z, Ae);
          if (Q !== K) return Z.valid;
          if (He && lt && se([W.name]), !X(o, W.name) || ve[W.name] > pt) continue;
          if (gt[W.name] && (Z.valid = !1, z) || (z || (ne(W.name), X(gt, W.name) ? Ae ? ic(u.errors, gt, W.name) : Be(u.errors, W.name, gt[W.name]) : it(u.errors, W.name)), r.shouldUseNativeValidation && gt[W.name])) break;
        }
        !ft(ce) && await De({
          context: Z,
          onlyCheckValid: z,
          fields: ce,
          name: F,
          eventType: V
        });
      }
    }
    return Z.valid;
  }, Le = () => {
    for (const g of h.unMount) {
      const z = X(o, g);
      z && (z._f.refs ? z._f.refs.every((C) => !yd(C)) : !yd(z._f.ref)) && dr(g);
    }
    h.unMount = /* @__PURE__ */ new Set();
  }, ue = (g, z) => (g && !ze(z) && Be(f, g, z), !zt(d.mount ? f : s, s)), Ee = (g, z, C) => {
    const V = d.mount ? f : ze(z) || !ze(g) ? s : z;
    return wd(g, h, ze(g) ? { ...V } : V, C, z);
  }, jn = (g) => gv(X(d.mount ? f : s, g, r.shouldUnregister ? X(s, g, []) : [])), fr = (g, z, C = {}, V = !1, Z = !1, Q = !1) => {
    const F = X(o, g);
    let G = z;
    if (F) {
      const W = F._f;
      W && (!W.disabled && Be(f, g, jd(z, W)), G = oc(W.ref) && dt(z) ? "" : z, _v(W.ref) ? [...W.ref.options].forEach((ce) => ce.selected = G.includes(ce.value)) : W.refs ? eu(W.ref) ? W.refs.forEach((ce) => {
        (!ce.defaultChecked || !ce.disabled) && (Array.isArray(G) ? ce.checked = !ze(ce.value) && G.includes(ce.value) : ce.checked = G === ce.value || !!G);
      }) : W.refs.forEach((ce) => ce.checked = ce.value === G) : Sc(W.ref) ? W.ref.value = "" : (W.ref.value = G, !W.ref.type && !Z && !Q && L.state.next({
        name: g,
        values: V ? f : ee(g) ? Ce(f) : void 0
      })));
    }
    (C.shouldDirty || C.shouldTouch) && T(g, F && F._f && !F._f.disabled && (F._f.valueAsNumber || F._f.valueAsDate || F._f.setValueAs) ? jd(z, F._f) : G, C.shouldTouch, C.shouldDirty, !Z), C.shouldValidate && Jt(g, { delayError: C.delayError }), C.shouldValidate && F && F._f && F._f.deps && (!Array.isArray(F._f.deps) || F._f.deps.length > 0) && Jt(F._f.deps);
  }, la = (g, z, C, V = !1, Z = !1, Q = !1) => {
    for (const F in z) {
      if (!Object.prototype.hasOwnProperty.call(z, F)) continue;
      const G = z[F], W = g + "." + F, ce = X(o, W);
      h.array.has(W) && L.array.next({
        name: W,
        values: V ? f : Ce(f)
      }), (h.array.has(g) || Xe(G) || ce && !ce._f) && !$r(G) ? la(W, G, C, V, Z, Q) : fr(W, G, C, V, Z, Q);
    }
  }, rn = (g, z, C, V, Z = !1) => {
    const Q = X(o, g), F = h.array.has(g), G = V ? z : Ce(z), W = zt(X(f, g), G);
    if (W || Be(f, g, G), F)
      L.array.next({
        name: g,
        values: V ? f : Ce(f)
      }), J("isDirty", "dirtyFields") && C.shouldDirty && (Y(), u.isDirty = ue(g, G), Z || L.state.next({
        name: g,
        dirtyFields: u.dirtyFields,
        isDirty: u.isDirty
      })), C.shouldValidate && Jt(g, { delayError: C.delayError });
    else {
      const ce = Array.isArray(G) && !G.length || ft(G), Ae = !W && !Z;
      !Q || Q._f || dt(G) || ce ? fr(g, G, C, V, Z, Ae) : la(g, G, C, V, Z, Ae);
    }
    if (!W && !Z) {
      const ce = ec(g, h), Ae = d.mount || ce ? g : void 0, He = F ? [] : Nz(h.array, g), lt = V ? f : ee(Ae) || He.some(ee) ? Ce(f) : void 0;
      L.state.next({
        ...ce && u,
        name: Ae,
        values: lt
      });
      for (const pt of He) L.state.next({
        name: pt,
        values: lt && Ce(f)
      });
    }
  }, rt = (g, z, C = {}) => rn(g, z, C, !1), Ie = (g, z = {}) => {
    const C = Bt(g) ? g(f) : g;
    if (!zt(f, C) || z.shouldValidate || z.shouldDirty || z.shouldTouch) {
      f = {
        ...f,
        ...C
      };
      for (const V of /* @__PURE__ */ new Set([...h.mount, ...h.array])) hd(C, V) && rn(V, X(C, V), z, !0, !0);
      if (z.shouldDirty && J("isDirty", "dirtyFields")) for (const V of Object.keys(C)) T(V, f[V], !1, !0);
      L.state.next({
        ...u,
        name: void 0,
        type: void 0,
        ...S.size ? { values: f } : {}
      }), z.shouldValidate && ie();
    }
  }, ln = async (g) => {
    d.mount = !0;
    const z = g.target;
    let C = z.name, V = !0;
    const Z = X(o, C), Q = be, F = (G) => {
      V = !!X(o, C) && !(ve[C] > Q) && zt(G, X(f, C, G));
    };
    if (Z) {
      d.keepIsValid = !1;
      let G, W, ce = !1;
      const Ae = z.type ? mp(Z._f) : Cd(g), He = g.type === za.BLUR || g.type === za.FOCUS_OUT, lt = !wz(Z._f) && !r.validate && !r.resolver && !X(u.errors, C) && !Z._f.deps, pt = lt || xz(He, X(u.touchedFields, C), u.isSubmitted, N, _), gt = ec(C, h, He);
      Be(f, C, Ce(Ae)), He ? (!z || !z.readOnly) && (Z._f.onBlur && Z._f.onBlur(g), Object.prototype.hasOwnProperty.call(p, C) && (ce = !0, p[C](0))) : Z._f.onChange && Z._f.onChange(g);
      const Yn = T(C, Ae, He), mr = !ft(Yn) || gt;
      if (!He && L.state.next({
        name: C,
        type: g.type,
        ...ee(C) ? { values: Ce(f) } : {}
      }), pt)
        return (!lt || !u.isValid) && J("isValid") && (r.mode === "onBlur" ? He && ie() : He || ie()), mr && L.state.next({
          name: C,
          ...gt ? {} : Yn
        });
      if (!r.resolver && r.validate && await Ue({
        name: C,
        eventType: g.type
      }), !He && gt && L.state.next({ ...u }), r.resolver) {
        const hr = K, { errors: Pr } = await he([C]);
        if (hr !== K) return;
        if (se([C]), F(Ae), !V) {
          !ft(Yn) && L.state.next(Yn);
          return;
        }
        const Oi = yp(u.errors, o, C), Wr = yp(Pr, o, Oi.name || C);
        G = Wr.error, C = Wr.name, W = ft(Pr);
      } else {
        const hr = K, Pr = ++pe;
        if (se([C], !0), G = (await Dd(Z, h.disabled, f, ge, r.shouldUseNativeValidation))[C], hr !== K) return;
        if (se([C]), F(Ae), V) {
          if (G) W = !1;
          else if (J("isValid")) {
            if (W = await De({
              fields: o,
              onlyCheckValid: !0,
              name: C,
              eventType: g.type
            }), hr !== K) return;
            F(Ae), Pr !== pe && (W = void 0);
          }
        }
      }
      V && (Z._f.deps && (!Array.isArray(Z._f.deps) || Z._f.deps.length > 0) && Jt(Z._f.deps), I(C, W, G, Yn), ce && Object.prototype.hasOwnProperty.call(p, C) && p[C](0));
    }
  }, wa = (g, z) => {
    if (X(u.errors, z) && g.focus)
      return g.focus(), 1;
  }, Jt = async (g, z = {}) => {
    d.keepIsValid = !1;
    let C, V;
    const Z = Dn(g), Q = K;
    if (r.resolver) {
      const F = await Se(ze(g) ? g : Z);
      C = ft(F), V = g ? !Z.some((G) => X(F, G)) : C;
    } else g ? (V = (await Promise.all(Z.map(async (F) => {
      const G = X(o, F);
      return await De({
        fields: G && G._f ? { [F]: G } : G,
        eventType: za.TRIGGER
      });
    }))).every(Boolean), (V || u.isValid) && ie()) : V = C = await De({
      fields: o,
      name: g,
      eventType: za.TRIGGER
    });
    if (Q !== K) return V;
    if (z.delayError && r.delayError && wt(g)) {
      const F = X(u.errors, g);
      F ? (it(u.errors, g), p[g] = we(g, () => de(g, F)), p[g](r.delayError)) : ne(g);
    }
    if (z.shouldTouch) {
      const F = (G) => {
        !h.array.has(G) && Be(u.touchedFields, G, !0);
      };
      for (const G of g ? Z : h.mount) {
        const W = X(o, G);
        Xe(W) || Array.isArray(W) ? Lr(o, (ce, Ae) => F(Ae), [G]) : F(G);
      }
    }
    return u.errors = { ...u.errors }, L.state.next({
      ...!wt(g) || J("isValid") && C !== u.isValid ? {} : { name: g },
      ...r.resolver || !g ? { isValid: C } : {},
      ...z.shouldTouch && J("touchedFields") ? { touchedFields: u.touchedFields } : {},
      errors: u.errors
    }), z.shouldFocus && !V && Lr(o, wa, g ? Z : h.mount), V;
  }, Qr = ((g, z) => {
    let C = ze(g) && !z ? { ...d.mount ? f : s } : d.mount ? f : s;
    return z && (C = o_(z.dirtyFields ? u.dirtyFields : u.touchedFields, C)), ze(g) ? C : wt(g) ? X(C, g) : g.map((V) => X(C, V));
  }), Fr = ((g) => ze(g) ? { ...u.errors } : wt(g) ? X(u.errors, g) : g.map((z) => X(u.errors, z))), ua = (g, z) => {
    const C = z || u, V = X(C.errors, g);
    return {
      invalid: !!V,
      isDirty: !!X(C.dirtyFields, g),
      error: V,
      isValidating: !!X(C.validatingFields, g),
      isTouched: !!X(C.touchedFields, g)
    };
  }, Da = (g) => {
    const z = g ? Dn(g) : void 0;
    z ? z.forEach((C) => {
      le(C), it(u.errors, C), u.errors = { ...u.errors }, L.state.next({
        name: C,
        errors: u.errors
      });
    }) : (Object.keys(p).forEach(ne), u.errors = {}, L.state.next({ errors: u.errors }));
  }, ia = (g, z, C) => {
    var V;
    le(g);
    const Z = X(o, g, { _f: {} }), Q = Z._f && Z._f.ref, { ref: F, message: G, type: W, types: ce, ...Ae } = X(u.errors, g) || {};
    if (Be(u.errors, g, {
      ...Ae,
      ...z,
      ref: Q
    }), u.errors = { ...u.errors }, L.state.next({
      name: g,
      errors: u.errors,
      isValid: !1
    }), C && C.shouldFocus) {
      const He = !((V = Z._f) === null || V === void 0) && V.refs ? Z._f.refs.find((lt) => !lt.disabled) || Z._f.refs[0] : Q;
      He && He.focus && He.focus();
    }
  }, lu = (g, z) => {
    if (Bt(g)) {
      const C = {};
      S.add(C);
      const { unsubscribe: V } = L.state.subscribe({ next: (Z) => "values" in Z && g(Z.values || Ee(void 0, z), Z) });
      return { unsubscribe: () => {
        S.delete(C), V();
      } };
    }
    return Ee(g, z, !0);
  }, uu = (g) => {
    const z = {
      name: g.name,
      exact: g.exact
    };
    g.formState && g.formState.values && S.add(z);
    const { unsubscribe: C } = L.state.subscribe({ next: (V) => {
      if (gp(g.name, V.name, g.exact) && Dz(V, g.formState || B, g.reRenderRoot)) {
        const Z = V.values || { ...f };
        g.callback({
          ...u,
          ...V,
          validatingFields: u.validatingFields,
          isValidating: u.isValidating,
          values: Z,
          defaultValues: s
        });
      }
    } });
    return () => {
      S.delete(z), C();
    };
  }, kn = (g) => {
    d.mount = !0;
    const z = Object.keys(g.formState || {}).filter((V) => g.formState && g.formState[V]);
    for (const V of z) P[V] = (P[V] || 0) + 1;
    const C = uu({
      ...g,
      formState: {
        ...j,
        ...g.formState
      }
    });
    return () => {
      for (const V of z.splice(0)) P[V]--;
      C();
    };
  }, dr = (g, z = {}) => {
    const C = g ? Dn(g) : [...h.mount], V = new Set(C);
    if (g)
      for (const Z of h.mount) C.some((Q) => Z.startsWith(`${Q}.`)) && V.add(Z);
    z.keepIsValidating || re(V);
    for (const Z of V)
      h.mount.delete(Z), h.array.delete(Z), h.disabled.delete(Z), it(o, Z), !z.keepValue && it(f, Z), z.keepError || (le(Z), it(u.errors, Z)), !z.keepDirty && it(u.dirtyFields, Z), !z.keepTouched && it(u.touchedFields, Z), !r.shouldUnregister && !z.keepDefaultValue && it(s, Z);
    z.keepError || (u.errors = { ...u.errors }), S.size && L.state.next({ values: Ce(f) }), L.state.next({
      ...u,
      ...z.keepDirty ? {} : { isDirty: ue() },
      ...z.keepIsValidating ? {} : { isValidating: !ft(u.validatingFields) }
    }), !z.keepIsValid && ie();
  }, Kr = ({ disabled: g, name: z }) => {
    if (Ft(g) && d.mount || g || h.disabled.has(z)) {
      const C = h.disabled.has(z) !== !!g;
      g ? h.disabled.add(z) : h.disabled.delete(z), C && d.mount && !d.action && ie();
    }
  }, iu = (g, z = {}) => {
    let C = X(o, g);
    const V = Ft(z.disabled) || Ft(r.disabled), Z = !h.registerName.has(g) && C && C._f && !C._f.mount;
    if ((!C || !C._f) && (ve[g] = ++be), Be(o, g, {
      ...C || {},
      _f: {
        ...C && C._f ? C._f : { ref: { name: g } },
        name: g,
        mount: !0,
        ...z
      }
    }), h.mount.add(g), C && C._f) {
      const Q = X(o, g);
      for (const F of yz) F in z || delete Q._f[F];
    }
    return C && !Z ? Kr({
      disabled: Ft(z.disabled) ? z.disabled : r.disabled,
      name: g
    }) : Kt(g, !0, z.value), {
      ...V ? { disabled: z.disabled || r.disabled } : {},
      ...r.progressive ? {
        required: !!Gl(z.required),
        min: Gl(z.min),
        max: Gl(z.max),
        minLength: Gl(z.minLength),
        maxLength: Gl(z.maxLength),
        pattern: Gl(z.pattern)
      } : {},
      name: g,
      onChange: ln,
      onBlur: ln,
      ref: (Q) => {
        if (Q) {
          h.registerName.add(g), iu(g, z), h.registerName.delete(g), C = X(o, g);
          const F = ze(Q.value) && Q.querySelectorAll && Q.querySelectorAll("input,select,textarea")[0] || Q, G = Az(F), W = C._f.refs || [];
          if (G ? W.find((Ae) => Ae === F) : F === C._f.ref) return;
          const ce = { ...C._f };
          G ? (ce.refs = [
            ...W.filter(yd),
            F,
            ...Array.isArray(X(s, g)) ? [{}] : []
          ], ce.ref = {
            type: F.type,
            name: g
          }) : (ce.ref = F, delete ce.refs), Be(o, g, { _f: ce }), Kt(g, !1, void 0, F);
        } else
          C = X(o, g, {}), C._f && (C._f.mount = !1), (r.shouldUnregister || z.shouldUnregister) && !(t_(h.array, g) && d.action) && h.unMount.add(g);
      }
    };
  }, Jr = () => r.shouldFocusError && !r.shouldUseNativeValidation && Lr(o, wa, h.mount), ou = (g) => {
    Ft(g) && (L.state.next({ disabled: g }), Lr(o, (z, C) => {
      const V = X(o, C);
      V && (z.disabled = V._f.disabled || g, Array.isArray(V._f.refs) && V._f.refs.forEach((Z) => {
        Z.disabled = V._f.disabled || g;
      }));
    }, 0));
  }, Ir = (g, z) => async (C) => {
    let V, Z, Q = !1;
    C && (C.preventDefault && C.preventDefault(), C.persist && C.persist());
    let F = Ce(f);
    L.state.next({ isSubmitting: !0 });
    const G = K, W = (ce) => {
      throw G === K && L.state.next({ isSubmitting: !1 }), ce;
    };
    if (r.resolver) {
      let ce;
      try {
        ce = await he();
      } catch (lt) {
        W(lt);
      }
      const { errors: Ae, values: He } = ce;
      if (G !== K) return;
      se(), Object.keys(p).forEach(ne), u.errors = Ae, F = Ce(He);
    } else {
      try {
        await De({
          fields: o,
          eventType: za.SUBMIT
        });
      } catch (ce) {
        W(ce);
      }
      if (G !== K) return;
      it(u.errors, fi), u.errors = { ...u.errors };
    }
    if (h.disabled.size && (Xe(F) || Array.isArray(F))) for (const ce of h.disabled) it(F, ce);
    if (ft(u.errors)) {
      L.state.next({ errors: {} });
      try {
        V = await g(F, C);
      } catch (ce) {
        Q = !0, Z = ce;
      }
    } else {
      if (z) try {
        await z({ ...u.errors }, C);
      } catch (ce) {
        W(ce);
      }
      G === K && (Jr(), setTimeout(Jr));
    }
    if (G === K && L.state.next({
      isSubmitted: !0,
      isSubmitting: !1,
      isSubmitSuccessful: ft(u.errors) && !Q,
      submitCount: u.submitCount + 1,
      errors: u.errors
    }), Q) throw Z;
    return V;
  }, cu = (g, z = {}) => {
    X(o, g) && (re([g]), ze(z.defaultValue) ? rt(g, Ce(X(s, g))) : (rt(g, z.defaultValue), s = Ce(s), Be(s, g, Ce(z.defaultValue))), z.keepTouched || it(u.touchedFields, g), z.keepDirty || (it(u.dirtyFields, g), u.isDirty = ze(z.defaultValue) ? ue() : ue(g, Ce(X(s, g)))), z.keepError || (le(g), it(u.errors, g), u.errors = { ...u.errors }, ie()), L.state.next({
      ...u,
      isValidating: !ft(u.validatingFields)
    }));
  }, Si = (g, z = {}) => {
    K++;
    const C = g ? Ce(g) : s, V = Ce(C), Z = ft(g), Q = V, F = o;
    if (Object.keys(p).forEach(ne), z.keepDefaultValues || (s = C), !z.keepValues) {
      if (z.keepDirtyValues) {
        const G = /* @__PURE__ */ new Set([...h.mount, ...c_(Oa(s, f, void 0, F), u.dirtyFields)]);
        for (const W of G) {
          const ce = X(u.dirtyFields, W), Ae = X(f, W), He = X(Q, W);
          ce && !ze(Ae) ? Be(Q, W, Ae) : !ce && !ze(He) && rt(W, He);
        }
      } else {
        if (mv && ze(g)) for (const G of h.mount) {
          const W = X(o, G);
          if (W && W._f) {
            const ce = Array.isArray(W._f.refs) ? W._f.refs[0] : W._f.ref;
            if (oc(ce)) {
              const Ae = ce.closest("form");
              if (Ae) {
                Ae.reset();
                break;
              }
            }
          }
        }
        if (z.keepFieldsRef) for (const G of h.mount) rt(G, X(Q, G));
        else o = {};
      }
      if (r.shouldUnregister) {
        if (f = z.keepDefaultValues ? Ce(s) : {}, z.keepFieldsRef) for (const G of h.mount) Be(f, G, X(Q, G));
      } else f = Ce(Q);
      L.array.next({ values: { ...Q } }), L.state.next({
        name: void 0,
        type: void 0,
        values: { ...Q }
      });
    }
    h = {
      mount: z.keepDirtyValues || z.keepFieldsRef ? h.mount : /* @__PURE__ */ new Set(),
      unMount: /* @__PURE__ */ new Set(),
      array: /* @__PURE__ */ new Set(),
      registerName: /* @__PURE__ */ new Set(),
      disabled: z.keepValues || z.keepDirtyValues || z.keepFieldsRef ? new Set([...h.disabled].filter((G) => X(o, G))) : /* @__PURE__ */ new Set(),
      watch: /* @__PURE__ */ new Set(),
      watchAll: !1,
      focus: ""
    }, d.mount = !B.isValid || !!z.keepIsValid || !!z.keepDirtyValues || !r.shouldUnregister && !ft(Q), d.watch = !!r.shouldUnregister, d.keepIsValid = !!z.keepIsValid, d.action = !1, d.actionArrayLengths.clear(), m = !1, z.keepErrors || (u.errors = {}), L.state.next({
      submitCount: z.keepSubmitCount ? u.submitCount : 0,
      isDirty: Z ? !1 : z.keepDirty ? u.isDirty : z.keepValues ? ue() : !!(z.keepDefaultValues && g && !zt(g, s)),
      isSubmitted: z.keepIsSubmitted ? u.isSubmitted : !1,
      dirtyFields: Z ? {} : z.keepDirtyValues ? z.keepDefaultValues && f ? Oa(s, f, void 0, F) : u.dirtyFields : z.keepDefaultValues && g ? Oa(s, g, void 0, F) : z.keepDirty ? u.dirtyFields : z.keepValues ? Oa(s, f, void 0, F) : {},
      touchedFields: z.keepTouched ? u.touchedFields : {},
      ...!z.keepIsValidating && (u.isValidating || !ft(u.validatingFields)) ? {
        validatingFields: {},
        isValidating: !1
      } : null,
      errors: z.keepErrors ? u.errors : {},
      isSubmitSuccessful: z.keepIsSubmitSuccessful ? u.isSubmitSuccessful : !1,
      isSubmitting: !1,
      defaultValues: s
    });
  }, Ei = (g, z) => Si(Bt(g) ? g(f) : g, {
    ...r.resetOptions,
    ...z
  }), qt = (g, z = {}) => {
    const C = X(o, g), V = C && C._f;
    if (V) {
      const Z = V.refs ? V.refs.find((Q) => !Q.disabled) || V.refs[0] : V.ref;
      Z.focus && setTimeout(() => {
        Z.focus(), z.shouldSelect && Bt(Z.select) && Z.select();
      });
    }
  }, wc = (g) => {
    const { name: z, type: C, values: V, ...Z } = g;
    Object.keys(Z).length && (u = {
      ...u,
      ...Z
    });
  };
  L.state.subscribe({ next: wc });
  const vr = {
    control: {
      register: iu,
      unregister: dr,
      getFieldState: ua,
      handleSubmit: Ir,
      setError: ia,
      _subscribe: uu,
      _runSchema: he,
      _updateIsValidating: se,
      _focusError: Jr,
      _getWatch: Ee,
      _getDirty: ue,
      _setValid: ie,
      _setFieldArray: me,
      _setDisabledField: Kr,
      _setErrors: Re,
      _getFieldArray: jn,
      _reset: Si,
      _resetDefaultValues: () => Bt(r.defaultValues) && r.defaultValues().then((g) => {
        Ei(g, r.resetOptions), L.state.next({ isLoading: !1 });
      }),
      _removeUnmounted: Le,
      _disableForm: ou,
      _subjects: L,
      _proxyFormState: B,
      get _fields() {
        return o;
      },
      get _formValues() {
        return f;
      },
      get _state() {
        return d;
      },
      set _state(g) {
        d = g;
      },
      get _defaultValues() {
        return s;
      },
      get _names() {
        return h;
      },
      set _names(g) {
        h = g;
      },
      get _formState() {
        return u;
      },
      get _options() {
        return r;
      },
      set _options(g) {
        r = {
          ...r,
          ...g
        }, _ = Kl(r.mode), N = Kl(r.reValidateMode), ge = r.criteriaMode === yn.all;
      }
    },
    subscribe: kn,
    trigger: Jt,
    register: iu,
    handleSubmit: Ir,
    watch: lu,
    setValue: rt,
    setValues: Ie,
    getValues: Qr,
    getErrors: Fr,
    reset: Ei,
    resetField: cu,
    resetDefaultValues: (g, z = {}) => {
      if (s = Ce(g), !z.keepDirty) {
        const C = Oa(s, f, void 0, o);
        u.dirtyFields = C, u.isDirty = !ft(C);
      }
      z.keepIsValid || ie(), L.state.next({
        ...u,
        defaultValues: s
      });
    },
    clearErrors: Da,
    unregister: dr,
    setError: ia,
    setFocus: qt,
    getFieldState: ua
  };
  return {
    ...vr,
    formControl: vr
  };
}
var _p = {
  mode: tc.mode,
  reValidateMode: tc.reValidateMode,
  shouldFocusError: tc.shouldFocusError,
  resolver: void 0,
  criteriaMode: void 0,
  delayError: void 0,
  shouldUnregister: void 0,
  shouldUseNativeValidation: void 0,
  context: void 0,
  progressive: void 0,
  resetOptions: void 0
};
function m_(n = {}) {
  const r = E.useRef(void 0), u = E.useRef(void 0), o = E.useRef(n.formControl), s = E.useRef(!1), f = E.useRef(!!n.validate), d = E.useRef(!!n.errors), m = E.useRef(!1), [h, p] = E.useState(() => ({
    ...Ce(v_),
    isLoading: Bt(n.defaultValues),
    errors: n.errors || {},
    disabled: n.disabled || !1,
    defaultValues: Bt(n.defaultValues) ? void 0 : n.defaultValues
  }));
  if (!r.current || n.formControl && o.current !== n.formControl)
    if (o.current = n.formControl, s.current = !1, n.formControl)
      r.current = {
        ...n.formControl,
        formState: h
      }, n.defaultValues && !Bt(n.defaultValues) && n.formControl.reset(n.defaultValues, n.resetOptions);
    else {
      const { formControl: P, ...J } = Uz(n);
      r.current = {
        ...J,
        formState: h
      };
    }
  const b = r.current.control, S = b._options, _ = {};
  for (const P in _p) P in S && !(P in n) && (_[P] = _p[P]);
  s.current && !n.disabled && (_.disabled = !1), b._options = {
    ..._,
    ...n,
    validate: n.validate
  };
  const N = () => ({
    ...b._formState,
    defaultValues: b._defaultValues
  }), { resyncIfNeeded: j, snapshot: B } = zc(N, a_);
  return Oc(() => {
    j(!0, N, p);
    const P = b._subscribe({
      formState: b._proxyFormState,
      callback: () => p({
        ...b._formState,
        defaultValues: b._defaultValues
      }),
      reRenderRoot: !0
    });
    return p((J) => ({
      ...J,
      isReady: !0
    })), b._formState.isReady = !0, b._subjects.state.next({ isReady: !0 }), () => {
      P(), B(!0, N);
    };
  }, [
    b,
    j,
    B
  ]), E.useEffect(() => {
    b._disableForm(s.current && !n.disabled ? !1 : n.disabled), s.current = !!n.disabled;
  }, [b, n.disabled]), E.useEffect(() => {
    n.mode && (b._options.mode = n.mode), n.reValidateMode && (b._options.reValidateMode = n.reValidateMode);
  }, [
    b,
    n.mode,
    n.reValidateMode
  ]), E.useEffect(() => {
    n.errors ? (b._setErrors(n.errors), b._focusError()) : d.current && b._setErrors({}), d.current = !!n.errors;
  }, [b, n.errors]), E.useEffect(() => {
    f.current && !n.validate && r.current && r.current.clearErrors(Ql), f.current = !!n.validate;
  }, [n.validate]), E.useEffect(() => {
    n.shouldUnregister && b._subjects.state.next({ values: b._getWatch() });
  }, [b, n.shouldUnregister]), E.useEffect(() => {
    if (b._proxyFormState.isDirty) {
      const P = b._getDirty();
      P !== h.isDirty && b._subjects.state.next({ isDirty: P });
    }
  }, [b, h.isDirty]), E.useEffect(() => {
    n.values && !zt(n.values, u.current) ? (b._reset(n.values, {
      keepFieldsRef: !0,
      ...b._options.resetOptions
    }), b._options.resetOptions && b._options.resetOptions.keepIsValid || b._setValid(), u.current = n.values, p((P) => ({ ...P }))) : b._resetDefaultValues();
  }, [b, n.values]), E.useEffect(() => {
    (!b._state.mount || !m.current && !n.values) && (b._setValid(), b._state.mount = !0), m.current = !0, b._state.watch && (b._state.watch = !1, b._subjects.state.next({ ...b._formState })), b._removeUnmounted();
  }), r.current.formState = E.useMemo(() => n_(h, b), [b, h]), r.current;
}
var bv = E.createContext(null);
bv.displayName = "HookFormContext";
var Vz = () => E.useContext(bv), Zz = ({ children: n, watch: r, getValues: u, getErrors: o, getFieldState: s, setError: f, clearErrors: d, setValue: m, setValues: h, trigger: p, formState: b, resetField: S, reset: _, resetDefaultValues: N, handleSubmit: j, unregister: B, control: P, register: J, setFocus: ee, subscribe: L }) => {
  const pe = E.useMemo(() => ({
    watch: r,
    getValues: u,
    getErrors: o,
    getFieldState: s,
    setError: f,
    clearErrors: d,
    setValue: m,
    setValues: h,
    trigger: p,
    formState: b,
    resetField: S,
    reset: _,
    resetDefaultValues: N,
    handleSubmit: j,
    unregister: B,
    control: P,
    register: J,
    setFocus: ee,
    subscribe: L
  }), [
    d,
    P,
    b,
    o,
    s,
    u,
    j,
    J,
    _,
    N,
    S,
    f,
    ee,
    m,
    h,
    L,
    p,
    B,
    r
  ]);
  return E.createElement(bv.Provider, { value: pe }, E.createElement(yv.Provider, { value: pe.control }, n));
}, bp = (n, r, u) => {
  if (n && "reportValidity" in n) {
    const o = X(u, r);
    n.setCustomValidity(o && o.message || ""), n.reportValidity();
  }
}, Ud = (n, r) => {
  for (const u in r.fields) {
    const o = r.fields[u];
    o && o.ref && "reportValidity" in o.ref ? bp(o.ref, u, n) : o && o.refs && o.refs.forEach((s) => bp(s, u, n));
  }
}, Sp = (n, r) => {
  r.shouldUseNativeValidation && Ud(n, r);
  const u = {};
  for (const o in n) {
    const s = X(r.fields, o), f = Object.assign(n[o] || {}, { ref: s && s.refs ? s.refs[0] : s && s.ref });
    if (Bz(r.names || Object.keys(n), o)) {
      const d = Object.assign({}, X(u, o));
      Be(d, "root", f), Be(u, o, d);
    } else Be(u, o, f);
  }
  return u;
}, Bz = (n, r) => {
  const u = Ep(r).replace(/[.*+?^${}()|\\]/g, "\\$&");
  return n.some((o) => Ep(o).match(`^${u}\\.\\d+`));
};
function Ep(n) {
  return n.replace(/\[(\d+)]/g, ".$1").replace(/[[\]]/g, "");
}
function Vd() {
  return Vd = Object.assign ? Object.assign.bind() : function(n) {
    for (var r = 1; r < arguments.length; r++) {
      var u = arguments[r];
      for (var o in u) ({}).hasOwnProperty.call(u, o) && (n[o] = u[o]);
    }
    return n;
  }, Vd.apply(null, arguments);
}
function Op(n, r) {
  try {
    var u = n();
  } catch (o) {
    return r(o);
  }
  return u && u.then ? u.then(void 0, r) : u;
}
function Hz(n, r) {
  for (var u = /* @__PURE__ */ Object.create(null); n.length; ) {
    var o = n[0], s = o.code, f = o.message, d = o.path.join(".");
    if (!u[d]) if ("unionErrors" in o) {
      var m, h, p = o.unionErrors.reduce(function(_, N) {
        return N.errors.length < _.errors.length ? N : _;
      }).errors[0];
      u[d] = {
        message: (m = p?.message) != null ? m : f,
        type: (h = p?.code) != null ? h : s
      };
    } else u[d] = {
      message: f,
      type: s
    };
    if ("unionErrors" in o && o.unionErrors.forEach(function(_) {
      return _.errors.forEach(function(N) {
        return n.push(N);
      });
    }), r) {
      var b = u[d].types, S = b && b[o.code];
      u[d] = pv(d, r, u, s, S ? [].concat(S, o.message) : o.message);
    }
    n.shift();
  }
  return u;
}
function $z(n, r) {
  for (var u = /* @__PURE__ */ Object.create(null), o = function() {
    var s = n[0], f = s.code, d = s.message, m = s.path.join(".");
    if (!u[m]) if (s.code === "invalid_union" && s.errors.length > 0) {
      var h, p, b = s.errors.reduce(function(N, j) {
        return j.length < N.length ? j : N;
      })[0];
      u[m] = {
        message: (h = b?.message) != null ? h : d,
        type: (p = b?.code) != null ? p : f
      };
    } else u[m] = {
      message: d,
      type: f
    };
    if (s.code === "invalid_union" && s.errors.forEach(function(N) {
      return N.forEach(function(j) {
        return n.push(Vd({}, j, { path: [].concat(s.path, j.path) }));
      });
    }), r) {
      var S = u[m].types, _ = S && S[s.code];
      u[m] = pv(m, r, u, f, _ ? [].concat(_, s.message) : s.message);
    }
    n.shift();
  }; n.length; ) o();
  return u;
}
function h_(n, r, u) {
  if (u === void 0 && (u = {}), (function(o) {
    return "_zod" in o && typeof o._zod == "object";
  })(n)) return function(o, s, f) {
    try {
      return Promise.resolve(Op(function() {
        function d(h) {
          return f.shouldUseNativeValidation && Ud({}, f), {
            errors: {},
            values: u.raw ? Object.assign({}, o) : h
          };
        }
        var m = n;
        return u.mode === "sync" ? d(m.parse(o, r)) : Promise.resolve(m.parseAsync(o, r)).then(d);
      }, function(d) {
        if ((function(m) {
          var h;
          return !(m == null || (h = m._zod) == null || (h = h.traits) == null || !h.has("$ZodError"));
        })(d)) return {
          values: {},
          errors: Sp($z(d.issues, !f.shouldUseNativeValidation && f.criteriaMode === "all"), f)
        };
        throw d;
      }));
    } catch (d) {
      return Promise.reject(d);
    }
  };
  if ((function(o) {
    return "_def" in o && typeof o._def == "object";
  })(n)) return function(o, s, f) {
    try {
      return Promise.resolve(Op(function() {
        return Promise.resolve(n[u.mode === "sync" ? "parse" : "parseAsync"](o, r)).then(function(d) {
          return f.shouldUseNativeValidation && Ud({}, f), {
            errors: {},
            values: u.raw ? Object.assign({}, o) : d
          };
        });
      }, function(d) {
        if ((function(m) {
          return Array.isArray(m?.issues);
        })(d)) return {
          values: {},
          errors: Sp(Hz(d.errors, !f.shouldUseNativeValidation && f.criteriaMode === "all"), f)
        };
        throw d;
      }));
    } catch (d) {
      return Promise.reject(d);
    }
  };
  throw new Error("Invalid input: not a Zod schema");
}
function Zd(n) {
  const r = Object.values(n).filter((u) => typeof u == "number");
  return Object.entries(n).filter(([u, o]) => r.indexOf(+u) === -1).map(([u, o]) => o);
}
function zp(n, r = "|") {
  return n.map((u) => S_(u)).join(r);
}
function Bd(n, r) {
  return typeof r == "bigint" ? r.toString() : r;
}
var Lz = class {
  constructor(n) {
    this._getter = n, this._value = void 0;
  }
  get value() {
    const n = this._getter;
    return n !== void 0 && (this._value = n(), this._getter = void 0), this._value;
  }
};
function Sv(n) {
  return new Lz(n);
}
function qz(n) {
  return n == null;
}
function Ev(n) {
  const r = n.startsWith("^") ? 1 : 0, u = n.endsWith("$") ? n.length - 1 : n.length;
  return n.slice(r, u);
}
function kz(n, r) {
  const u = n / r, o = Math.round(u), s = 4 * Number.EPSILON * Math.max(Math.abs(u), 1);
  return Math.abs(u - o) < s ? 0 : u - o;
}
function Xr(n, r, u) {
  Object.defineProperty(n, r, {
    value: u,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function y_(n) {
  const r = Object.getOwnPropertyDescriptor(n, "shape");
  return r?.get ? r.get.raw : r?.value;
}
function Ca(n) {
  return y_(n._zod.def) ?? n._zod.def.shape;
}
function p_(n, r, u) {
  Object.defineProperty(n, r, {
    get() {
      const o = u();
      return Xr(this, r, o), o;
    },
    enumerable: !0,
    configurable: !0
  });
}
function g_(n, r, u) {
  r in n ? Xr(n, r, u) : n[r] = u;
}
function Gr(n, r, u, o) {
  const s = Ca(r);
  for (const f of u) {
    const d = Object.getOwnPropertyDescriptor(s, f);
    d.enumerable && (d.get ? p_(n, f, () => {
      const m = r._zod.def.shape[f];
      return o ? o(m, f) : m;
    }) : g_(n, f, o ? o(d.value, f) : d.value));
  }
}
function Yz(n, r) {
  for (const u of Reflect.ownKeys(r)) {
    const o = Object.getOwnPropertyDescriptor(r, u);
    o.enumerable && (o.get ? p_(n, u, () => r[u]) : g_(n, u, o.value));
  }
}
function pn(...n) {
  const r = {};
  for (const u of n) {
    const o = Object.getOwnPropertyDescriptors(u);
    Object.assign(r, o);
  }
  return Object.defineProperties({}, r);
}
function Gz(n) {
  return JSON.stringify(n);
}
function Xz(n) {
  return n.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var __ = "captureStackTrace" in Error ? Error.captureStackTrace : (...n) => {
};
function sc(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
var Qz = /* @__PURE__ */ Sv(() => {
  if (ra.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
  try {
    return new Function(""), !0;
  } catch {
    return !1;
  }
});
function vi(n) {
  if (sc(n) === !1) return !1;
  const r = n.constructor;
  if (r === void 0 || typeof r != "function") return !0;
  const u = r.prototype;
  return !(sc(u) === !1 || Object.prototype.hasOwnProperty.call(u, "isPrototypeOf") === !1);
}
function b_(n) {
  return vi(n) ? { ...n } : Array.isArray(n) ? [...n] : n instanceof Map ? new Map(n) : n instanceof Set ? new Set(n) : n;
}
var Fz = /* @__PURE__ */ new Set([
  "string",
  "number",
  "symbol"
]);
function Tc(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function cr(n, r, u) {
  const o = new n._zod.constr(r ?? n._zod.def);
  return (!r || u?.parent) && (o._zod.parent = n), o;
}
function _e(n) {
  const r = n;
  if (!r) return {};
  if (typeof r == "string") return { error: () => r };
  if (r?.message !== void 0) {
    if (r?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    r.error = r.message;
  }
  return delete r.message, typeof r.error == "string" ? {
    ...r,
    error: () => r.error
  } : r;
}
function S_(n) {
  return typeof n == "bigint" ? n.toString() + "n" : typeof n == "string" ? `"${n}"` : `${n}`;
}
function Kz(n) {
  return Object.keys(n).filter((r) => n[r]._zod.optin !== void 0 && n[r]._zod.optout === "optional");
}
var E_ = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Jz = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Iz(n, r) {
  const u = n._zod.def, o = u.checks;
  if (o && o.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = {};
  return Gr(s, n, Nc(n, r)), cr(n, pn(u, {
    shape: s,
    checks: []
  }));
}
function Nc(n, r) {
  const u = Ca(n), o = [];
  for (const s of Reflect.ownKeys(r)) {
    if (!Object.getOwnPropertyDescriptor(u, s)?.enumerable) throw new Error(`Unrecognized key: "${String(s)}"`);
    r[s] && o.push(s);
  }
  return o;
}
function Pz(n, r) {
  const u = n._zod.def, o = u.checks;
  if (o && o.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = new Set(Nc(n, r)), f = {};
  return Gr(f, n, Reflect.ownKeys(Ca(n)).filter((d) => !s.has(d))), cr(n, pn(u, {
    shape: f,
    checks: []
  }));
}
function Wz(n, r) {
  if (!vi(r)) throw new Error("Invalid input to extend: expected a plain object");
  const u = n._zod.def.checks;
  if (u && u.length > 0) {
    const o = Ca(n);
    for (const s of Reflect.ownKeys(r)) if (Object.getOwnPropertyDescriptor(o, s) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return cr(n, pn(n._zod.def, { shape: O_(n, r) }));
}
function O_(n, r) {
  const u = {};
  return Gr(u, n, Reflect.ownKeys(Ca(n))), Yz(u, r), u;
}
function eA(n, r) {
  if (!vi(r)) throw new Error("Invalid input to safeExtend: expected a plain object");
  return cr(n, pn(n._zod.def, { shape: O_(n, r) }));
}
function tA(n, r) {
  if (!r?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (n._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const u = {};
  return Gr(u, n, Reflect.ownKeys(Ca(n))), Gr(u, r, Reflect.ownKeys(Ca(r))), cr(n, pn(n._zod.def, {
    shape: u,
    get catchall() {
      return r._zod.def.catchall;
    },
    checks: r._zod.def.checks ?? []
  }));
}
function Ap(n, r, u, o = "partial") {
  const s = r._zod.def.checks;
  if (s && s.length > 0) throw new Error(`.${o}() cannot be used on object schemas containing refinements`);
  const f = u ? new Set(Nc(r, u)) : void 0, d = {};
  return Gr(d, r, Reflect.ownKeys(Ca(r)), n && ((m, h) => f && !f.has(h) ? m : new n({
    type: "optional",
    innerType: m
  }))), cr(r, pn(r._zod.def, {
    shape: d,
    checks: []
  }));
}
function nA(n, r, u) {
  const o = u ? new Set(Nc(r, u)) : void 0, s = {};
  return Gr(s, r, Reflect.ownKeys(Ca(r)), (f, d) => o && !o.has(d) ? f : new n({
    type: "nonoptional",
    innerType: f
  })), cr(r, pn(r._zod.def, { shape: s }));
}
function Aa(n, r = 0) {
  if (n.aborted === !0) return !0;
  for (let u = r; u < n.issues.length; u++) if (n.issues[u]?.continue !== !0) return !0;
  return !1;
}
function aA(n, r = 0) {
  if (n.aborted === !0) return !0;
  for (let u = r; u < n.issues.length; u++) if (n.issues[u]?.continue === !1) return !0;
  return !1;
}
function z_(n, r) {
  return r.map((u) => {
    var o;
    return (o = u).path ?? (o.path = []), u.path.unshift(n), u;
  });
}
function ni(n) {
  return typeof n == "string" ? n : n?.message;
}
function Tp(n) {
  const r = [];
  for (const u of n ?? []) {
    const o = u._zod.def;
    if (!/_(length|size)$|_equals$/.test(o.check)) break;
    const s = o.maximum ?? o.length ?? o.size;
    s >= 0 && r.push([s, u]);
  }
  return r;
}
function Hd(n, r, u) {
  var o;
  for (let s = r; s < n.length; s++) (o = n[s]).schema ?? (o.schema = u);
}
function nu(n, r, u) {
  var o;
  const s = n.inst?._zod?.traits;
  s?.has("$ZodType") && (s.has("$ZodCheck") ? (o = n).schema ?? (o.schema = n.inst) : n.schema = n.inst);
  const f = n.schema !== n.inst ? n.schema?._zod.def?.error : void 0, d = n.message ? n.message : ni(n.inst?._zod.def?.error?.(n)) ?? ni(f?.(n)) ?? ni(r?.error?.(n)) ?? ni(u.customError?.(n)) ?? ni(u.localeError?.(n)) ?? "Invalid input", m = {};
  for (const h of Object.keys(n))
    h === "inst" || h === "schema" || h === "continue" || h === "input" || h === "__proto__" || (m[h] = n[h]);
  return m.path ?? (m.path = []), m.message = d, r?.reportInput && (m.input = n.input), m;
}
var rA = /[\uD800-\uDBFF]/;
function Ov(n) {
  const r = n.length;
  if (!rA.test(n)) return r;
  let u = r;
  for (let o = 0; o < r - 1; o++) (n.charCodeAt(o) & 64512) === 55296 && (n.charCodeAt(o + 1) & 64512) === 56320 && (u--, o++);
  return u;
}
function zv(n) {
  return Array.isArray(n) ? "array" : typeof n == "string" ? "string" : "unknown";
}
function lA(n) {
  const r = typeof n;
  switch (r) {
    case "number":
      return Number.isNaN(n) ? "nan" : "number";
    case "object": {
      if (n === null) return "null";
      if (Array.isArray(n)) return "array";
      const u = n;
      if (u && Object.getPrototypeOf(u) !== Object.prototype && "constructor" in u && u.constructor) return u.constructor.name;
    }
  }
  return r;
}
function mi(...n) {
  const [r, u, o] = n;
  return typeof r == "string" ? {
    message: r,
    code: "custom",
    input: u,
    inst: o
  } : { ...r };
}
function uA(n, r) {
  for (const u in r) {
    const o = Object.getOwnPropertyDescriptor(r, u);
    o.get ? Object.defineProperty(n, u, {
      ...o,
      enumerable: !1
    }) : iA(n, u, o.value);
  }
}
function ur(n, r, u, o = !0) {
  return Object.defineProperty(n, r, {
    configurable: !0,
    writable: !0,
    enumerable: o,
    value: u
  }), u;
}
function A_(n, r, u) {
  return ur(n, r, u, !1);
}
// @__NO_SIDE_EFFECTS__
function T_(n, r) {
  for (const u in n) {
    const o = n[u];
    Object.defineProperty(r, u, {
      configurable: !0,
      enumerable: !0,
      get() {
        return ur(this, u, o(this));
      },
      set(s) {
        ur(this, u, s);
      }
    });
  }
  return r;
}
function iA(n, r, u) {
  Object.defineProperty(n, r, {
    configurable: !0,
    get() {
      return this == null ? u : ur(this, r, u.bind(this));
    },
    set(o) {
      ur(this, r, o);
    }
  });
}
function oA(n, r) {
  const u = Object.getPrototypeOf(n);
  return r in u ? void 0 : u;
}
var pd, rr = !1, cA = {
  configurable: !0,
  get() {
    rr = !0;
  }
};
function Je(n, r, u) {
  const o = Object.getPrototypeOf(n._zod);
  if (r in o && pd !== n._zod) {
    pd = void 0;
    return;
  }
  pd = n._zod, Object.defineProperty(o, r, {
    configurable: !0,
    get() {
      Object.defineProperty(this, r, cA);
      const s = rr;
      rr = !1;
      try {
        const f = u(this);
        return rr ? delete this[r] : Object.defineProperty(this, r, {
          configurable: !0,
          writable: !0,
          value: f
        }), rr = rr || s, f;
      } catch (f) {
        throw delete this[r], rr = rr || s, f;
      }
    },
    set(s) {
      Object.defineProperty(this, r, {
        configurable: !0,
        writable: !0,
        value: s
      });
    }
  });
}
function sA(n, r, u, o) {
  const s = oA(n, r);
  s && Object.defineProperty(s, r, {
    configurable: !0,
    get() {
      const f = {
        configurable: !0,
        writable: !0,
        enumerable: o,
        value: void 0
      };
      return Object.defineProperty(this, r, f), f.value = u(this), Object.defineProperty(this, r, f), f.value;
    },
    set(f) {
      Object.defineProperty(this, r, {
        configurable: !0,
        writable: !0,
        enumerable: o,
        value: f
      });
    }
  });
}
var fA = "~constantCatch";
function dA(n) {
  const r = () => n;
  return r[fA] = !0, r;
}
var Np, gd = {
  value: void 0,
  enumerable: !1
}, Cp = "captureStackTrace" in Error ? Error : null;
function vA(n) {
  const r = Cp;
  if (r) {
    const u = r.stackTraceLimit;
    if (typeof u == "number") {
      try {
        r.stackTraceLimit = 0;
      } catch {
        return Cp = null, new n();
      }
      try {
        return new n();
      } finally {
        r.stackTraceLimit = u;
      }
    }
  }
  return new n();
}
// @__NO_SIDE_EFFECTS__
function k(n, r, u, o) {
  const s = {};
  function f(_) {
    this.def = _, this.constr = S, this.traits = /* @__PURE__ */ new Set();
  }
  f.prototype = s;
  const d = u, m = d && /* @__PURE__ */ new WeakSet();
  function h(_, N) {
    if (_._zod) {
      if (_._zod.traits.has(n)) return;
    } else {
      gd.value = new f(N);
      try {
        Object.defineProperty(_, "_zod", gd);
      } finally {
        gd.value = void 0;
      }
    }
    if (_._zod.traits.add(n), r(_, N), m) {
      const B = Object.getPrototypeOf(_), P = _._zod.constr.prototype;
      let J = B;
      for (; J && J !== P; ) J = Object.getPrototypeOf(J);
      const ee = J ?? B;
      m.has(ee) || (m.add(ee), uA(ee, d));
    }
    const j = S.prototype;
    for (const B in j)
      Object.prototype.hasOwnProperty.call(j, B) && (B in _ || (_[B] = j[B].bind(_)));
  }
  const p = o?.Parent ?? Object;
  class b extends p {
  }
  Object.defineProperty(b, "name", { value: n });
  function S(_) {
    const N = o?.Parent ? vA(b) : this;
    h(N, _);
    const j = N._zod.deferred;
    if (j) {
      for (const P of j) P();
      N._zod.deferred = void 0;
    }
    const B = globalThis.__zod_globalConfig?.postProcessor;
    return B && B(N), N;
  }
  return Object.defineProperty(S, "init", { value: h }), Object.defineProperty(S, Symbol.hasInstance, { value: (_) => o?.Parent && _ instanceof o.Parent ? !0 : _?._zod?.traits?.has(n) }), Object.defineProperty(S, "name", { value: n }), S;
}
var kr = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, N_ = class extends Error {
  constructor(n) {
    super(`Encountered unidirectional transform during encode: ${n}`), this.name = "ZodEncodeError";
  }
};
(Np = globalThis).__zod_globalConfig ?? (Np.__zod_globalConfig = {});
var ra = globalThis.__zod_globalConfig;
function sr(n) {
  return n && Object.assign(ra, n), ra;
}
function mA() {
  const n = this._zod;
  return n.message ?? (n.message = JSON.stringify(n.def, Bd, 2)), n.message;
}
function hA(n) {
  this._zod.message = n;
}
var yA = {
  get: mA,
  set: hA,
  enumerable: !0,
  configurable: !0
}, _d = {
  value: void 0,
  enumerable: !1
}, Rp = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), pA = (n, r) => {
  n.name = "$ZodError", _d.value = r, Object.defineProperty(n, "issues", _d), _d.value = void 0, Object.defineProperty(n, "message", yA);
  const u = Object.getPrototypeOf(n);
  Rp.has(u) || (Rp.add(u), Object.defineProperty(u, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const o = () => this.message;
      return Object.defineProperty(this, "toString", {
        value: o,
        configurable: !0,
        writable: !0
      }), o;
    },
    set(o) {
      Object.defineProperty(this, "toString", {
        value: o,
        configurable: !0,
        writable: !0
      });
    }
  }));
}, gA = /* @__PURE__ */ k("$ZodError", pA);
function _A(n, r, u) {
  return Object.prototype.hasOwnProperty.call(n, r) || (r === "__proto__" ? Object.defineProperty(n, r, {
    value: u(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : n[r] = u()), n[r];
}
function bA(n, r = (u) => u.message) {
  const u = {}, o = [];
  for (const s of n.issues) s.path.length > 0 ? _A(u, s.path[0], () => []).push(r(s)) : o.push(r(s));
  return {
    formErrors: o,
    fieldErrors: u
  };
}
function SA(n, r = (u) => u.message) {
  const u = { _errors: [] }, o = (s, f = []) => {
    for (const d of s.issues) if (d.code === "invalid_union" && d.errors.length) d.errors.map((m) => o({ issues: m }, [...f, ...d.path]));
    else if (d.code === "invalid_key") o({ issues: d.issues }, [...f, ...d.path]);
    else if (d.code === "invalid_element") o({ issues: d.issues }, [...f, ...d.path]);
    else {
      const m = [...f, ...d.path];
      if (m.length === 0) u._errors.push(r(d));
      else {
        let h = u, p = 0;
        for (; p < m.length; ) {
          const b = m[p], S = p === m.length - 1;
          if (b === "_errors") {
            S && h._errors.push(r(d)), p++;
            continue;
          }
          Object.prototype.hasOwnProperty.call(h, b) || Object.defineProperty(h, b, {
            value: { _errors: [] },
            enumerable: !0,
            writable: !0,
            configurable: !0
          });
          const _ = h[b];
          S && _._errors.push(r(d)), h = _, p++;
        }
      }
    }
  };
  return o(n), u;
}
function Cc(n, r) {
  return {
    callee: r?.callee ?? n,
    Err: r?.Err
  };
}
var Av = (n) => {
  const r = (u, o, s, f) => {
    const d = s ? {
      ...s,
      async: !1
    } : { async: !1 }, m = u._zod.run({
      value: o,
      issues: []
    }, d);
    if (m instanceof Promise) throw new kr();
    if (m.issues.length) {
      const h = new (f?.Err ?? n)(m.issues.map((p) => nu(p, d, sr())));
      throw __(h, f?.callee ?? r), h;
    }
    return m.value;
  };
  return r;
}, Tv = (n) => {
  const r = async (u, o, s, f) => {
    const d = s ? {
      ...s,
      async: !0
    } : { async: !0 };
    let m = u._zod.run({
      value: o,
      issues: []
    }, d);
    if (m instanceof Promise && (m = await m), m.issues.length) {
      const h = new (f?.Err ?? n)(m.issues.map((p) => nu(p, d, sr())));
      throw __(h, f?.callee ?? r), h;
    }
    return m.value;
  };
  return r;
}, Nv = (n) => (r, u, o) => {
  const s = o ? {
    ...o,
    async: !1
  } : { async: !1 }, f = r._zod.run({
    value: u,
    issues: []
  }, s);
  if (f instanceof Promise) throw new kr();
  return f.issues.length ? C_(n, f.issues, s) : {
    success: !0,
    data: f.value
  };
};
function C_(n, r, u) {
  let o;
  return {
    success: !1,
    get error() {
      return o || (o = new n(r.map((s) => nu(s, u, sr()))), r = void 0, u = void 0), o;
    },
    set error(s) {
      o = s, r = void 0, u = void 0;
    }
  };
}
var Cv = (n) => async (r, u, o) => {
  const s = o ? {
    ...o,
    async: !0
  } : { async: !0 };
  let f = r._zod.run({
    value: u,
    issues: []
  }, s);
  return f instanceof Promise && (f = await f), f.issues.length ? C_(n, f.issues, s) : {
    success: !0,
    data: f.value
  };
}, EA = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), OA = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), zA = ((n, r, u) => {
  const o = n._zod.bag.validator;
  if (o !== void 0) {
    if (o(r) !== EA) return !0;
    if (o.definite === !0 && u === void 0) return !1;
  }
  return AA(n, r, u);
});
function AA(n, r, u) {
  const o = u ? {
    ...u,
    async: !1,
    abortEarly: !0
  } : {
    async: !1,
    abortEarly: !0
  }, s = n._zod.bag.fallbackRun;
  let f;
  if (s ? (o[OA] = !0, f = s({
    value: r,
    issues: []
  }, o)) : f = n._zod.run({
    value: r,
    issues: []
  }, o), f instanceof Promise) throw new kr();
  return f.issues.length === 0;
}
var TA = async (n, r, u) => {
  const o = u ? {
    ...u,
    async: !0,
    abortEarly: !0
  } : {
    async: !0,
    abortEarly: !0
  };
  let s = n._zod.run({
    value: r,
    issues: []
  }, o);
  return s instanceof Promise && (s = await s), s.issues.length === 0;
}, NA = (n) => {
  const r = Av(n), u = (o, s, f, d) => {
    const m = f ? {
      ...f,
      direction: "backward"
    } : { direction: "backward" };
    return r(o, s, m, Cc(u, d));
  };
  return u;
}, CA = (n) => {
  const r = Av(n), u = (o, s, f, d) => r(o, s, f, Cc(u, d));
  return u;
}, RA = (n) => {
  const r = Tv(n), u = async (o, s, f, d) => {
    const m = f ? {
      ...f,
      direction: "backward"
    } : { direction: "backward" };
    return await r(o, s, m, Cc(u, d));
  };
  return u;
}, wA = (n) => {
  const r = Tv(n), u = async (o, s, f, d) => await r(o, s, f, Cc(u, d));
  return u;
}, DA = (n) => (r, u, o) => {
  const s = o ? {
    ...o,
    direction: "backward"
  } : { direction: "backward" };
  return Nv(n)(r, u, s);
}, xA = (n) => (r, u, o) => Nv(n)(r, u, o), MA = (n) => async (r, u, o) => {
  const s = o ? {
    ...o,
    direction: "backward"
  } : { direction: "backward" };
  return Cv(n)(r, u, s);
}, jA = (n) => async (r, u, o) => Cv(n)(r, u, o), UA = /^[cC][0-9a-z]{6,}$/, VA = /^[0-9a-z]+$/, ZA = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, BA = /^[0-9a-vA-V]{20}$/, HA = /^[A-Za-z0-9]{27}$/, $A = /^[a-zA-Z0-9_-]{21}$/;
function LA(n) {
  return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`);
}
var qA = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, kA = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, wp = (n) => n ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, YA = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, GA = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function XA() {
  return new RegExp(GA, "u");
}
var QA = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, FA = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, KA = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, JA = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, IA = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, PA = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, WA = /^https?$/, eT = /^\+[1-9]\d{6,14}$/, R_ = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function tT(n) {
  return new RegExp(`^${n}$`);
}
var nT = /* @__PURE__ */ tT(R_);
function $d(n) {
  const r = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof n.precision == "number" ? n.precision === -1 ? `${r}` : n.precision === 0 ? `${r}:[0-5]\\d` : `${r}:[0-5]\\d\\.\\d{${n.precision}}` : n.seconds ? `${r}:[0-5]\\d(?:\\.\\d+)?` : `${r}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function aT(n) {
  return new RegExp(`^${$d(n)}$`);
}
function rT(n) {
  const r = ["Z"];
  n.offset && r.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const u = `${$d({
    precision: n.precision,
    seconds: !0
  })}(?:${r.join("|")})`, o = n.local ? `${u}|${$d({ precision: n.precision })}` : u;
  return new RegExp(`^${R_}T(?:${o})$`);
}
var lT = /^[\s\S]{0,}$/, uT = /^-?\d+(?:\.\d+)?$/, iT = /^(?:true|false)$/i, oT = /^[^A-Z]*$/, cT = /^[^a-z]*$/, an = /* @__PURE__ */ k("$ZodCheck", (n, r) => {
  var u;
  n._zod ?? (n._zod = {}), n._zod.def = r, (u = n._zod).onattach ?? (u.onattach = []);
}), Rv = (n) => {
  const r = n.value;
  return !qz(r) && r.length !== void 0;
}, fc = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, w_ = /* @__PURE__ */ k("$ZodCheckLessThan", (n, r) => {
  an.init(n, r);
  const u = fc[typeof r.value];
  n._zod.check = (o) => {
    (r.inclusive ? o.value <= r.value : o.value < r.value) || o.issues.push({
      origin: fc[typeof o.value] ?? u,
      code: "too_big",
      maximum: typeof r.value == "object" ? r.value.getTime() : r.value,
      input: o.value,
      inclusive: r.inclusive,
      inst: n,
      continue: !r.abort
    });
  };
}), D_ = /* @__PURE__ */ k("$ZodCheckGreaterThan", (n, r) => {
  an.init(n, r);
  const u = fc[typeof r.value];
  n._zod.check = (o) => {
    (r.inclusive ? o.value >= r.value : o.value > r.value) || o.issues.push({
      origin: fc[typeof o.value] ?? u,
      code: "too_small",
      minimum: typeof r.value == "object" ? r.value.getTime() : r.value,
      input: o.value,
      inclusive: r.inclusive,
      inst: n,
      continue: !r.abort
    });
  };
}), sT = /* @__PURE__ */ k("$ZodCheckMultipleOf", (n, r) => {
  an.init(n, r), n._zod.check = (u) => {
    if (typeof u.value != typeof r.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof u.value == "bigint" ? r.value !== BigInt(0) && u.value % r.value === BigInt(0) : kz(u.value, r.value) === 0) || u.issues.push({
      origin: typeof u.value,
      code: "not_multiple_of",
      divisor: r.value,
      input: u.value,
      inst: n,
      continue: !r.abort
    });
  };
}), fT = /* @__PURE__ */ k("$ZodCheckNumberFormat", (n, r) => {
  an.init(n, r), r.format = r.format || "float64";
  const u = r.format?.includes("int"), o = u ? "int" : "number", [s, f] = E_[r.format];
  n._zod.check = (d) => {
    const m = d.value;
    if (u) {
      if (!Number.isInteger(m)) {
        d.issues.push({
          expected: o,
          format: r.format,
          code: "invalid_type",
          continue: !1,
          input: m,
          inst: n
        });
        return;
      }
      if (!Number.isSafeInteger(m)) {
        m > 0 ? d.issues.push({
          input: m,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: n,
          origin: o,
          inclusive: !0,
          continue: !r.abort
        }) : d.issues.push({
          input: m,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: n,
          origin: o,
          inclusive: !0,
          continue: !r.abort
        });
        return;
      }
    }
    m < s && d.issues.push({
      origin: "number",
      input: m,
      code: "too_small",
      minimum: s,
      inclusive: !0,
      inst: n,
      continue: !r.abort
    }), m > f && d.issues.push({
      origin: "number",
      input: m,
      code: "too_big",
      maximum: f,
      inclusive: !0,
      inst: n,
      continue: !r.abort
    });
  };
}), dT = /* @__PURE__ */ k("$ZodCheckMaxLength", (n, r) => {
  var u;
  an.init(n, r), (u = n._zod.def).when ?? (u.when = Rv), n._zod.check = (o) => {
    const s = o.value, f = s.length;
    if ((typeof s == "string" && f > r.maximum ? Ov(s) : f) <= r.maximum) return;
    const d = zv(s);
    o.issues.push({
      origin: d,
      code: "too_big",
      maximum: r.maximum,
      inclusive: !0,
      input: s,
      inst: n,
      continue: !r.abort
    });
  };
}), vT = /* @__PURE__ */ k("$ZodCheckMinLength", (n, r) => {
  var u;
  an.init(n, r), (u = n._zod.def).when ?? (u.when = Rv), n._zod.check = (o) => {
    const s = o.value, f = s.length;
    if ((typeof s == "string" && f >= r.minimum && f < r.minimum * 2 ? Ov(s) : f) >= r.minimum) return;
    const d = zv(s);
    o.issues.push({
      origin: d,
      code: "too_small",
      minimum: r.minimum,
      inclusive: !0,
      input: s,
      inst: n,
      continue: !r.abort
    });
  };
}), mT = /* @__PURE__ */ k("$ZodCheckLengthEquals", (n, r) => {
  var u;
  an.init(n, r), (u = n._zod.def).when ?? (u.when = Rv), n._zod.check = (o) => {
    const s = o.value, f = s.length, d = typeof s == "string" && f >= r.length && f <= r.length * 2 ? Ov(s) : f;
    if (d === r.length) return;
    const m = zv(s), h = d > r.length;
    o.issues.push({
      origin: m,
      ...h ? {
        code: "too_big",
        maximum: r.length
      } : {
        code: "too_small",
        minimum: r.length
      },
      inclusive: !0,
      exact: !0,
      input: o.value,
      inst: n,
      continue: !r.abort
    });
  };
}), Rc = /* @__PURE__ */ k("$ZodCheckStringFormat", (n, r) => {
  var u, o;
  an.init(n, r), r.pattern ? (u = n._zod).check ?? (u.check = (s) => {
    r.pattern.lastIndex = 0, !r.pattern.test(s.value) && s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: r.format,
      input: s.value,
      ...r.pattern ? { pattern: r.pattern.toString() } : {},
      inst: n,
      continue: !r.abort
    });
  }) : (o = n._zod).check ?? (o.check = () => {
  });
}), hT = /* @__PURE__ */ k("$ZodCheckRegex", (n, r) => {
  Rc.init(n, r), n._zod.check = (u) => {
    r.pattern.lastIndex = 0, !r.pattern.test(u.value) && u.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: u.value,
      pattern: r.pattern.toString(),
      inst: n,
      continue: !r.abort
    });
  };
}), yT = /* @__PURE__ */ k("$ZodCheckLowerCase", (n, r) => {
  r.pattern ?? (r.pattern = oT), Rc.init(n, r);
}), pT = /* @__PURE__ */ k("$ZodCheckUpperCase", (n, r) => {
  r.pattern ?? (r.pattern = cT), Rc.init(n, r);
}), gT = /* @__PURE__ */ k("$ZodCheckIncludes", (n, r) => {
  an.init(n, r);
  const u = Tc(r.includes);
  r.pattern = new RegExp(typeof r.position == "number" ? `^.{${r.position},}${u}` : u), n._zod.check = (o) => {
    o.value.includes(r.includes, r.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: r.includes,
      input: o.value,
      inst: n,
      continue: !r.abort
    });
  };
}), _T = /* @__PURE__ */ k("$ZodCheckStartsWith", (n, r) => {
  an.init(n, r);
  const u = new RegExp(`^${Tc(r.prefix)}.*`);
  r.pattern ?? (r.pattern = u), n._zod.check = (o) => {
    o.value.startsWith(r.prefix) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: r.prefix,
      input: o.value,
      inst: n,
      continue: !r.abort
    });
  };
}), bT = /* @__PURE__ */ k("$ZodCheckEndsWith", (n, r) => {
  an.init(n, r);
  const u = new RegExp(`.*${Tc(r.suffix)}$`);
  r.pattern ?? (r.pattern = u), n._zod.check = (o) => {
    o.value.endsWith(r.suffix) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: r.suffix,
      input: o.value,
      inst: n,
      continue: !r.abort
    });
  };
}), ST = /* @__PURE__ */ k("$ZodCheckOverwrite", (n, r) => {
  an.init(n, r), n._zod.check = (u) => {
    u.value = r.tx(u.value);
  };
}), ET = class {
  constructor(n = [], r = {}) {
    this.content = [], this.indent = 0, this.args = n, this.closed = r;
  }
  indented(n) {
    this.indent += 1;
    try {
      n(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(n) {
    if (typeof n == "function") {
      n(this, { execution: "sync" }), n(this, { execution: "async" });
      return;
    }
    const r = n.split(`
`).filter((s) => s), u = Math.min(...r.map((s) => s.length - s.trimStart().length)), o = r.map((s) => s.slice(u)).map((s) => " ".repeat(this.indent * 2) + s);
    for (const s of o) this.content.push(s);
  }
  compile() {
    const n = Function, r = this?.content ?? [""];
    return new n(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${r.join(`
`)}
};`)(...Object.values(this.closed));
  }
}, OT = {
  major: 4,
  minor: 6,
  patch: 7
}, ht = /* @__PURE__ */ k("$ZodType", (n, r) => {
  var u;
  n ?? (n = {}), n._zod.def = r, n._zod.bag = n._zod.bag || {}, n._zod.version = OT;
  const o = n._zod.def.checks, s = n._zod.traits.has("$ZodCheck") ? [n, ...o ?? []] : o?.length ? [...o] : [];
  for (const f of s) for (const d of f._zod.onattach) d(n);
  if (s.length === 0)
    (u = n._zod).deferred ?? (u.deferred = []), n._zod.deferred?.push(() => {
      n._zod.run = n._zod.parse;
    });
  else {
    const f = (m, h, p) => {
      if (m.memo) return m;
      let b = Aa(m), S;
      for (const _ of h) {
        if (_._zod.def.when) {
          if (aA(m) || !_._zod.def.when(m)) continue;
        } else if (b) continue;
        const N = m.issues.length, j = _._zod.check(m);
        if (j instanceof Promise && p?.async === !1) throw new kr();
        if (S || j instanceof Promise) S = (S ?? Promise.resolve()).then(async () => {
          await j, m.issues.length !== N && (Hd(m.issues, N, n), b || (b = Aa(m, N)));
        });
        else {
          if (m.issues.length === N) continue;
          Hd(m.issues, N, n), b || (b = Aa(m, N));
        }
      }
      return S ? S.then(() => m) : m;
    }, d = (m, h, p) => {
      if (Aa(m))
        return m.aborted = !0, m;
      const b = f(h, s, p);
      if (b instanceof Promise) {
        if (p.async === !1) throw new kr();
        return b.then((S) => n._zod.parse(S, p));
      }
      return n._zod.parse(b, p);
    };
    n._zod.run = (m, h) => {
      if (h.skipChecks) return n._zod.parse(m, h);
      if (h.direction === "backward") {
        const b = n._zod.parse({
          value: m.value,
          issues: []
        }, {
          ...h,
          skipChecks: !0
        });
        return b instanceof Promise ? b.then((S) => d(S, m, h)) : d(b, m, h);
      }
      const p = n._zod.parse(m, h);
      if (p instanceof Promise) {
        if (h.async === !1) throw new kr();
        return p.then((b) => f(b, s, h));
      }
      return f(p, s, h);
    };
  }
}, {
  get "~standard"() {
    return A_(this, "~standard", M_(this));
  },
  set "~standard"(n) {
    ur(this, "~standard", n);
  }
}), x_ = (n, r) => n.issues.length ? { issues: n.issues.map((u) => nu(u, r, sr())) } : { value: n.value };
async function zT(n, r) {
  const u = { async: !0 };
  return x_(await n._zod.run({
    value: r,
    issues: []
  }, u), u);
}
function M_(n) {
  return {
    validate: (r) => {
      const u = { async: !1 };
      try {
        const o = n._zod.run({
          value: r,
          issues: []
        }, u);
        if (!(o instanceof Promise)) return x_(o, u);
      } catch {
      }
      return zT(n, r);
    },
    vendor: "zod",
    version: 1
  };
}
var wv = /* @__PURE__ */ k("$ZodString", (n, r) => {
  ht.init(n, r), n._zod.pattern = r.pattern ?? lT, n._zod.parse = (u, o) => {
    if (r.coerce) try {
      u.value = String(u.value);
    } catch {
    }
    return typeof u.value == "string" || u.issues.push({
      expected: "string",
      code: "invalid_type",
      input: u.value,
      inst: n
    }), u;
  };
}), at = /* @__PURE__ */ k("$ZodStringFormat", (n, r) => {
  Rc.init(n, r), wv.init(n, r);
}), AT = /* @__PURE__ */ k("$ZodGUID", (n, r) => {
  r.pattern ?? (r.pattern = kA), at.init(n, r);
}), TT = /* @__PURE__ */ k("$ZodUUID", (n, r) => {
  if (r.version) {
    const u = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[r.version];
    if (u === void 0) throw new Error(`Invalid UUID version: "${r.version}"`);
    r.pattern ?? (r.pattern = wp(u));
  } else r.pattern ?? (r.pattern = wp());
  at.init(n, r);
}), NT = /* @__PURE__ */ k("$ZodEmail", (n, r) => {
  r.pattern ?? (r.pattern = YA), at.init(n, r);
});
function j_(n) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(n) : (new URL(n), !0);
  } catch {
    return !1;
  }
}
function CT(n, r) {
  return !("normalize" in r) && !("hostname" in r) && !("protocol" in r) ? j_(n) || 2 : RT(n, r);
}
function RT(n, r) {
  if (!r.normalize && r.protocol?.source === WA.source && !/^https?:\/\//i.test(n)) return 1;
  try {
    if (typeof URL < "u") {
      const u = URL;
      if (typeof u.parse == "function") return u.parse(n) ?? 2;
    }
    return new URL(n);
  } catch {
    return 2;
  }
}
var wT = /[\t\n\r]/g;
function Dp(n) {
  return n.replace(wT, "");
}
function DT(n, r) {
  return r.lastIndex = 0, r.test(n.hostname);
}
function xT(n, r) {
  return r.lastIndex = 0, r.test(n.protocol.endsWith(":") ? n.protocol.slice(0, -1) : n.protocol);
}
var MT = /* @__PURE__ */ k("$ZodURL", (n, r) => {
  at.init(n, r), n._zod.check = (u) => {
    try {
      const o = u.value.trim(), s = CT(o, r);
      if (s === 1) {
        u.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: u.value,
          inst: n,
          continue: !r.abort
        });
        return;
      }
      if (s === 2) {
        u.issues.push({
          code: "invalid_format",
          format: "url",
          input: u.value,
          inst: n,
          continue: !r.abort
        });
        return;
      }
      if (s === !0) {
        u.value = Dp(o);
        return;
      }
      r.hostname && !DT(s, r.hostname) && u.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: r.hostname.source,
        input: u.value,
        inst: n,
        continue: !r.abort
      }), r.protocol && !xT(s, r.protocol) && u.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: r.protocol.source,
        input: u.value,
        inst: n,
        continue: !r.abort
      }), u.value = r.normalize ? s.href : Dp(o);
      return;
    } catch {
      u.issues.push({
        code: "invalid_format",
        format: "url",
        input: u.value,
        inst: n,
        continue: !r.abort
      });
    }
  };
}), jT = /* @__PURE__ */ k("$ZodEmoji", (n, r) => {
  r.pattern ?? (r.pattern = XA()), at.init(n, r);
}), UT = /* @__PURE__ */ k("$ZodNanoID", (n, r) => {
  if (r.length !== void 0 && (!Number.isInteger(r.length) || r.length < 1)) throw new Error(`Invalid nanoid length: ${r.length}`);
  r.pattern ?? (r.pattern = r.length === void 0 ? $A : LA(r.length)), at.init(n, r);
}), VT = /* @__PURE__ */ k("$ZodCUID", (n, r) => {
  r.pattern ?? (r.pattern = UA), at.init(n, r);
}), ZT = /* @__PURE__ */ k("$ZodCUID2", (n, r) => {
  r.pattern ?? (r.pattern = VA), at.init(n, r);
}), BT = /* @__PURE__ */ k("$ZodULID", (n, r) => {
  r.pattern ?? (r.pattern = ZA), at.init(n, r);
}), HT = /* @__PURE__ */ k("$ZodXID", (n, r) => {
  r.pattern ?? (r.pattern = BA), at.init(n, r);
}), $T = /* @__PURE__ */ k("$ZodKSUID", (n, r) => {
  r.pattern ?? (r.pattern = HA), at.init(n, r);
}), LT = /* @__PURE__ */ k("$ZodISODateTime", (n, r) => {
  r.pattern ?? (r.pattern = rT(r)), at.init(n, r);
}), qT = /* @__PURE__ */ k("$ZodISODate", (n, r) => {
  r.pattern ?? (r.pattern = nT), at.init(n, r);
}), kT = /* @__PURE__ */ k("$ZodISOTime", (n, r) => {
  r.pattern ?? (r.pattern = aT(r)), at.init(n, r);
}), YT = /* @__PURE__ */ k("$ZodISODuration", (n, r) => {
  r.pattern ?? (r.pattern = qA), at.init(n, r);
}), GT = /* @__PURE__ */ k("$ZodIPv4", (n, r) => {
  r.pattern ?? (r.pattern = QA), at.init(n, r);
}), XT = /^[0-9a-fA-F:.]+$/;
function U_(n) {
  return XT.test(n) ? j_(`http://[${n}]`) : !1;
}
var QT = /* @__PURE__ */ k("$ZodIPv6", (n, r) => {
  r.pattern ?? (r.pattern = FA), at.init(n, r), n._zod.check = (u) => {
    U_(u.value) || u.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: u.value,
      inst: n,
      continue: !r.abort
    });
  };
}), FT = /* @__PURE__ */ k("$ZodCIDRv4", (n, r) => {
  r.pattern ?? (r.pattern = KA), at.init(n, r);
});
function KT(n) {
  const r = n.split("/");
  if (r.length !== 2) return !1;
  const [u, o] = r;
  if (!o) return !1;
  const s = Number(o);
  return `${s}` !== o || s < 0 || s > 128 ? !1 : U_(u);
}
var JT = /* @__PURE__ */ k("$ZodCIDRv6", (n, r) => {
  r.pattern ?? (r.pattern = JA), at.init(n, r), n._zod.check = (u) => {
    KT(u.value) || u.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: u.value,
      inst: n,
      continue: !r.abort
    });
  };
});
function V_(n) {
  if (n === "") return !0;
  if (/\s/.test(n) || n.length % 4 !== 0) return !1;
  try {
    return atob(n), !0;
  } catch {
    return !1;
  }
}
var Z_ = /^[0-9a-zA-Z+/]*={0,2}$/, IT = /* @__PURE__ */ k("$ZodBase64", (n, r) => {
  r.pattern ?? (r.pattern = Z_), at.init(n, r), n._zod.check = (u) => {
    V_(u.value) || u.issues.push({
      code: "invalid_format",
      format: "base64",
      input: u.value,
      inst: n,
      continue: !r.abort
    });
  };
}), Dv = /^[A-Za-z0-9_-]*$/;
function PT(n) {
  if (!Dv.test(n)) return !1;
  const r = n.replace(/[-_]/g, (u) => u === "-" ? "+" : "/");
  return V_(r.padEnd(Math.ceil(r.length / 4) * 4, "="));
}
var WT = /* @__PURE__ */ k("$ZodBase64URL", (n, r) => {
  r.pattern ?? (r.pattern = Dv), at.init(n, r), n._zod.check = (u) => {
    PT(u.value) || u.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: u.value,
      inst: n,
      continue: !r.abort
    });
  };
}), e2 = /* @__PURE__ */ k("$ZodE164", (n, r) => {
  r.pattern ?? (r.pattern = eT), at.init(n, r);
});
function t2(n, r = null) {
  try {
    const u = n.split(".");
    if (u.length !== 3) return !1;
    const [o] = u;
    if (!o) return !1;
    const s = JSON.parse(atob(o));
    return !("typ" in s && s?.typ !== "JWT" || !s.alg || r && (!("alg" in s) || s.alg !== r));
  } catch {
    return !1;
  }
}
var n2 = /* @__PURE__ */ k("$ZodJWT", (n, r) => {
  at.init(n, r), n._zod.check = (u) => {
    t2(u.value, r.alg) || u.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: u.value,
      inst: n,
      continue: !r.abort
    });
  };
}), B_ = /* @__PURE__ */ k("$ZodNumber", (n, r) => {
  ht.init(n, r), n._zod.pattern = uT, n._zod.parse = (u, o) => {
    if (r.coerce) try {
      u.value = Number(u.value);
    } catch {
    }
    const s = u.value;
    if (typeof s == "number" && !Number.isNaN(s) && Number.isFinite(s)) return u;
    const f = typeof s == "number" ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : String(s) : void 0;
    return u.issues.push({
      expected: "number",
      code: "invalid_type",
      input: s,
      inst: n,
      ...f ? { received: f } : {}
    }), u;
  };
}), a2 = /* @__PURE__ */ k("$ZodNumberFormat", (n, r) => {
  fT.init(n, r), B_.init(n, r);
}), r2 = /* @__PURE__ */ k("$ZodBoolean", (n, r) => {
  ht.init(n, r), n._zod.pattern = iT, n._zod.parse = (u, o) => {
    if (r.coerce) try {
      u.value = !!u.value;
    } catch {
    }
    const s = u.value;
    return typeof s == "boolean" || u.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: s,
      inst: n
    }), u;
  };
}), l2 = /* @__PURE__ */ k("$ZodUnknown", (n, r) => {
  ht.init(n, r), n._zod.parse = (u) => u;
}), u2 = /* @__PURE__ */ k("$ZodNever", (n, r) => {
  ht.init(n, r), n._zod.parse = (u, o) => (u.issues.push({
    expected: "never",
    code: "invalid_type",
    input: u.value,
    inst: n
  }), u);
});
function i2(n, r) {
  const u = Tp(n._zod.def.checks);
  if (!u.length) return;
  const o = Math.min(...u.map((f) => f[0])), s = n._zod.parse;
  n._zod.parse = (f, d) => {
    const m = r(f.value);
    if (m > o && !d?.skipChecks && d?.direction !== "backward") {
      for (const [h, p] of Tp(n._zod.def.checks)) if (m > h && p._zod.def.when(f)) {
        const b = f.issues.length;
        return p._zod.check(f), f.issues[b].continue = !1, Hd(f.issues, b, n), f;
      }
    }
    return s(f, d);
  };
}
var o2 = (n) => Array.isArray(n) ? n.length : -1;
function xp(n, r, u) {
  n.issues.length && r.issues.push(...z_(u, n.issues)), r.value[u] = n.value;
}
var c2 = /* @__PURE__ */ k("$ZodArray", (n, r) => {
  ht.init(n, r);
  const u = ra.memoizer;
  u?.attach(n), n._zod.parse = (o, s) => {
    const f = o.value;
    if (!Array.isArray(f))
      return o.issues.push({
        expected: "array",
        code: "invalid_type",
        input: f,
        inst: n
      }), o;
    o.value = u ? u.alloc(n, o, Array(f.length), s) : Array(f.length);
    const d = [], m = s?.abortEarly;
    for (let h = 0; h < f.length; h++) {
      const p = f[h], b = r.element._zod.run({
        value: p,
        issues: []
      }, s);
      if (b instanceof Promise) d.push(b.then((S) => xp(S, o, h)));
      else if (xp(b, o, h), m && b.issues.length !== 0 && Aa(b)) break;
    }
    return d.length ? Promise.all(d).then(() => o) : o;
  }, i2(n, o2);
});
function dc(n, r, u, o, s, f) {
  const d = u in o, m = f === "optional";
  if (!(!d && m && s === "optional")) {
    if (n.issues.length) {
      if (s !== void 0 && m && !d) return;
      r.issues.push(...z_(u, n.issues));
    }
    if (!d && s === void 0) {
      n.issues.length || r.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [u]
      });
      return;
    }
    n.value === void 0 ? (d || s === "defaulted" && !m) && (r.value[u] = void 0) : r.value[u] = n.value;
  }
}
var s2 = [];
function H_(n) {
  const r = Object.keys(n.shape), u = Object.getOwnPropertySymbols(n.shape), o = u.length ? u : s2, s = o.length ? [...r, ...o] : r;
  for (const d of s) if (!n.shape?.[d]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(d)}": expected a Zod schema`);
  const f = Kz(n.shape);
  return {
    ...n,
    allKeys: s,
    symbolKeys: o,
    keySet: new Set(r),
    numKeys: r.length,
    optionalKeys: new Set(f)
  };
}
function $_(n, r, u, o, s, f, d) {
  const m = [], h = s.keySet, p = s.catchall._zod, b = p.def.type, S = p.optin, _ = p.optout;
  let N = 0;
  for (const j in r) {
    if (d && u.issues.length !== N) {
      if (Aa(u, N)) break;
      N = u.issues.length;
    }
    if (h.has(j)) continue;
    if (j === "__proto__") {
      b === "never" && m.push(j);
      continue;
    }
    if (b === "never") {
      m.push(j);
      continue;
    }
    const B = p.run({
      value: r[j],
      issues: []
    }, o);
    B instanceof Promise ? n.push(B.then((P) => dc(P, u, j, r, S, _))) : dc(B, u, j, r, S, _);
  }
  return m.length && u.issues.push({
    code: "unrecognized_keys",
    keys: m,
    input: r,
    inst: f,
    continue: !0
  }), n.length ? Promise.all(n).then(() => u) : u;
}
var f2 = /* @__PURE__ */ k("$ZodObject", (n, r) => {
  ht.init(n, r);
  const u = Object.getOwnPropertyDescriptor(r, "shape"), o = u?.get ? u.get.raw : r.shape ?? {};
  if (o) {
    const p = () => {
      const b = { ...o };
      return Object.defineProperty(r, "shape", { value: b }), p.raw = b, b;
    };
    p.raw = o, Object.defineProperty(r, "shape", { get: p });
  }
  const s = Sv(() => H_(r));
  Je(n, "propValues", (p) => {
    const b = p.def.shape, S = {};
    for (const _ in b) {
      const N = b[_]._zod;
      if (N.values) {
        Object.prototype.hasOwnProperty.call(S, _) || Xr(S, _, /* @__PURE__ */ new Set());
        for (const j of N.values) S[_].add(j);
        N.optin !== void 0 && S[_].add(void 0);
      }
    }
    return S;
  });
  const f = sc, d = r.catchall;
  let m;
  const h = ra.memoizer;
  h?.attach(n), n._zod.parse = (p, b) => {
    m ?? (m = s.value);
    const S = p.value;
    if (!f(S))
      return p.issues.push({
        expected: "object",
        code: "invalid_type",
        input: S,
        inst: n
      }), p;
    p.value = h ? h.alloc(n, p, {}, b) : {};
    const _ = [], N = m.shape, j = b?.abortEarly;
    let B = p.issues.length;
    for (const P of m.allKeys) {
      if (j && p.issues.length !== B) {
        if (Aa(p, B)) break;
        B = p.issues.length;
      }
      if (P === "__proto__") continue;
      const J = N[P], ee = J._zod.optin, L = J._zod.optout, pe = J._zod.run({
        value: S[P],
        issues: []
      }, b);
      pe instanceof Promise ? _.push(pe.then((te) => dc(te, p, P, S, ee, L))) : dc(pe, p, P, S, ee, L);
    }
    return d ? $_(_, S, p, b, s.value, n, j === !0) : _.length ? Promise.all(_).then(() => p) : p;
  };
}), d2 = /* @__PURE__ */ k("$ZodObjectJIT", (n, r) => {
  f2.init(n, r);
  const u = n._zod.parse, o = Sv(() => H_(r)), s = ra.memoizer, f = (N) => {
    const j = o.value, B = j.symbolKeys, P = new ET(["payload", "ctx"], {
      shape: N,
      inst: n,
      memo: s,
      syms: B
    }), J = (te) => `shape[${te}]._zod.run({ value: input[${te}], issues: [] }, ctx)`, ee = (te, K) => `
          let ${te}_ab = false;
          for (let i = 0; i < ${te}.issues.length; i++) {
            const iss = ${te}.issues[i];
            iss.path = iss.path ? [${K}, ...iss.path] : [${K}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${te}_ab = true;
          }
          if (${te}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    P.write("const input = payload.value;");
    const L = /* @__PURE__ */ Object.create(null);
    let pe = 0;
    for (const te of j.allKeys) L[te] = `key_${pe++}`;
    P.write(s ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const te of j.allKeys) {
      if (te === "__proto__") continue;
      const K = L[te], be = typeof te == "symbol" ? `syms[${B.indexOf(te)}]` : Gz(te), ve = `${be} in input`, ge = N[te], we = ge?._zod?.optin, ne = we !== void 0, le = ge?._zod?.optout === "optional";
      if (P.write(`const ${K} = ${J(be)};`), ne && le) {
        const ie = we === "optional" ? `${K}_present` : `${K}.value !== undefined || ${K}_present`;
        P.write(`
        const ${K}_present = ${ve};
        if (!${K}.issues.length || ${K}_present) {
          if (${K}.issues.length) {${ee(K, be)}
          }

          if (${ie}) {
            newResult[${be}] = ${K}.value;
          }
        }

      `);
      } else ne ? (P.write(`
        if (${K}.issues.length) {${ee(K, be)}
        }
      `), we === "defaulted" ? P.write(`newResult[${be}] = ${K}.value;`) : P.write(`
        if (${K}.value !== undefined || ${ve}) {
          newResult[${be}] = ${K}.value;
        }
      `)) : P.write(`
        const ${K}_present = ${ve};
        if (${K}.issues.length) {${ee(K, be)}
        }
        if (!${K}_present && !${K}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${be}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${K}_present) {
          newResult[${be}] = ${K}.value;
        }

      `);
    }
    return P.write("payload.value = newResult;"), P.write("return payload;"), P.compile();
  };
  let d;
  const m = sc, h = !ra.jitless, b = h && Qz.value, S = r.catchall;
  let _;
  n._zod.parse = (N, j) => {
    _ ?? (_ = o.value);
    const B = N.value;
    return m(B) ? h && b && j?.async === !1 && j.jitless !== !0 ? (d || (d = f(r.shape)), N = d(N, j), S ? $_([], B, N, j, _, n, j?.abortEarly === !0) : N) : u(N, j) : (N.issues.push({
      expected: "object",
      code: "invalid_type",
      input: B,
      inst: n
    }), N);
  };
});
function Mp(n, r, u, o) {
  for (const f of n) if (f.issues.length === 0)
    return r.value = f.value, r;
  const s = n.filter((f) => !Aa(f));
  return s.length === 1 ? (r.value = s[0].value, s[0]) : (r.issues.push({
    code: "invalid_union",
    input: r.value,
    inst: u,
    errors: n.map((f) => f.issues.map((d) => nu(d, o, sr())))
  }), r);
}
var v2 = /* @__PURE__ */ k("$ZodUnion", (n, r) => {
  ht.init(n, r), Je(n, "optin", (o) => o.def.options.some((s) => s._zod.optin === "defaulted") ? "defaulted" : o.def.options.some((s) => s._zod.optin !== void 0) ? "optional" : void 0), Je(n, "optout", (o) => o.def.options.some((s) => s._zod.optout === "optional") ? "optional" : void 0), Je(n, "values", (o) => {
    if (o.def.options.every((s) => s._zod.values)) return new Set(o.def.options.flatMap((s) => Array.from(s._zod.values)));
  }), Je(n, "pattern", (o) => {
    if (o.def.options.every((s) => s._zod.pattern)) {
      const s = o.def.options.map((f) => f._zod.pattern);
      return new RegExp(`^(${s.map((f) => Ev(f.source)).join("|")})$`);
    }
  });
  const u = r.options.length === 1 ? r.options[0]._zod.run : null;
  n._zod.parse = (o, s) => {
    if (u) return u(o, s);
    let f = !1;
    const d = [];
    for (const m of r.options) {
      const h = m._zod.run({
        value: o.value,
        issues: []
      }, s);
      if (h instanceof Promise)
        d.push(h), f = !0;
      else {
        if (h.issues.length === 0) return h;
        d.push(h);
      }
    }
    return f ? Promise.all(d).then((m) => Mp(m, o, n, s)) : Mp(d, o, n, s);
  };
}), m2 = /* @__PURE__ */ k("$ZodIntersection", (n, r) => {
  ht.init(n, r), n._zod.parse = (u, o) => {
    const s = u.value, f = r.left._zod.run({
      value: s,
      issues: []
    }, o), d = r.right._zod.run({
      value: s,
      issues: []
    }, o);
    return f instanceof Promise || d instanceof Promise ? Promise.all([f, d]).then(([m, h]) => jp(u, m, h)) : jp(u, f, d);
  };
});
function Ld(n, r) {
  if (n === r) return {
    valid: !0,
    data: n
  };
  if (n instanceof Date && r instanceof Date && +n == +r) return {
    valid: !0,
    data: n
  };
  if (vi(n) && vi(r)) {
    const u = Object.keys(r), o = Object.keys(n).filter((f) => u.indexOf(f) !== -1), s = {
      ...n,
      ...r
    };
    Object.prototype.hasOwnProperty.call(s, "__proto__") && delete s.__proto__;
    for (const f of o) {
      if (f === "__proto__") continue;
      const d = Ld(n[f], r[f]);
      if (!d.valid) return {
        valid: !1,
        mergeErrorPath: [f, ...d.mergeErrorPath]
      };
      s[f] = d.data;
    }
    return {
      valid: !0,
      data: s
    };
  }
  if (Array.isArray(n) && Array.isArray(r)) {
    if (n.length !== r.length) return {
      valid: !1,
      mergeErrorPath: []
    };
    const u = [];
    for (let o = 0; o < n.length; o++) {
      const s = Ld(n[o], r[o]);
      if (!s.valid) return {
        valid: !1,
        mergeErrorPath: [o, ...s.mergeErrorPath]
      };
      u.push(s.data);
    }
    return {
      valid: !0,
      data: u
    };
  }
  return {
    valid: !1,
    mergeErrorPath: []
  };
}
function jp(n, r, u) {
  const o = /* @__PURE__ */ new Map();
  let s;
  const f = /* @__PURE__ */ new Map(), d = (p, b) => {
    let S;
    if (p.code === "unrecognized_keys" && !p.path?.length)
      s ?? (s = p), S = p.keys;
    else if (p.code === "invalid_key" && p.origin === "record" && p.path?.length === 1) {
      const _ = String(p.path[0]);
      f.has(_) || f.set(_, p), S = [_];
    } else return !1;
    for (const _ of S)
      o.has(_) || o.set(_, {}), o.get(_)[b] = !0;
    return !0;
  };
  for (const p of r.issues) d(p, "l") || n.issues.push(p);
  for (const p of u.issues) d(p, "r") || n.issues.push(p);
  const m = [...o].filter(([, p]) => p.l && p.r).map(([p]) => p);
  if (m.length) {
    const p = s ? m.filter((b) => s.keys.includes(b)) : [];
    p.length && n.issues.push({
      ...s,
      keys: p
    });
    for (const b of m) !p.includes(b) && f.has(b) && n.issues.push(f.get(b));
  }
  const h = Ld(r.value, u.value);
  if (!h.valid) {
    if (Aa(n)) return n;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(h.mergeErrorPath)}`);
  }
  return n.value = h.data, n;
}
var h2 = /* @__PURE__ */ k("$ZodEnum", (n, r) => {
  ht.init(n, r);
  const u = Zd(r.entries), o = new Set(u);
  n._zod.values = o, Je(n, "pattern", (s) => {
    const f = Zd(s.def.entries).filter((d) => Fz.has(typeof d));
    return new RegExp(f.length ? `^(${f.map((d) => Tc(d.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), n._zod.parse = (s, f) => {
    const d = s.value;
    return o.has(d) || s.issues.push({
      code: "invalid_value",
      values: u,
      input: d,
      inst: n
    }), s;
  };
}), y2 = /* @__PURE__ */ k("$ZodTransform", (n, r) => {
  ht.init(n, r), n._zod.optin = "optional", ra.memoizer?.guard(n), n._zod.parse = (u, o) => {
    if (o.direction === "backward") throw new N_(n.constructor.name);
    const s = r.transform(u.value, u);
    if (o.async) return (s instanceof Promise ? s : Promise.resolve(s)).then((f) => (u.value = f, u));
    if (s instanceof Promise) throw new kr();
    return u.value = s, u;
  };
});
function Up(n, r) {
  return n.value = r.issues.length ? void 0 : r.value, n;
}
var L_ = /* @__PURE__ */ k("$ZodOptional", (n, r) => {
  ht.init(n, r), Je(n, "optin", (u) => u.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), n._zod.optout = "optional", Je(n, "values", (u) => {
    const o = u.def.innerType._zod.values;
    return o ? /* @__PURE__ */ new Set([...o, void 0]) : void 0;
  }), Je(n, "pattern", (u) => {
    const o = u.def.innerType._zod.pattern;
    return o ? new RegExp(`^(${Ev(o.source)})?$`) : void 0;
  }), n._zod.parse = (u, o) => {
    if (u.value === void 0) {
      if (r.innerType._zod.optin !== "defaulted") return u;
      const s = r.innerType._zod.run({
        value: u.value,
        issues: []
      }, o);
      return s instanceof Promise ? s.then((f) => Up(u, f)) : Up(u, s);
    }
    return r.innerType._zod.run(u, o);
  };
}), p2 = /* @__PURE__ */ k("$ZodExactOptional", (n, r) => {
  L_.init(n, r), Je(n, "values", (u) => u.def.innerType._zod.values), Je(n, "pattern", (u) => u.def.innerType._zod.pattern), n._zod.parse = (u, o) => r.innerType._zod.run(u, o);
}), g2 = /* @__PURE__ */ k("$ZodNullable", (n, r) => {
  ht.init(n, r), Je(n, "optin", (u) => u.def.innerType._zod.optin), Je(n, "optout", (u) => u.def.innerType._zod.optout), Je(n, "pattern", (u) => {
    const o = u.def.innerType._zod.pattern;
    return o ? new RegExp(`^(${Ev(o.source)}|null)$`) : void 0;
  }), Je(n, "values", (u) => u.def.innerType._zod.values ? /* @__PURE__ */ new Set([...u.def.innerType._zod.values, null]) : void 0), n._zod.parse = (u, o) => u.value === null ? u : r.innerType._zod.run(u, o);
}), _2 = /* @__PURE__ */ k("$ZodDefault", (n, r) => {
  ht.init(n, r), n._zod.optin = "defaulted", Je(n, "values", (u) => u.def.innerType._zod.values), n._zod.parse = (u, o) => {
    if (o.direction === "backward") return r.innerType._zod.run(u, o);
    if (u.value === void 0)
      return u.value = r.defaultValue, u;
    const s = r.innerType._zod.run(u, o);
    return s instanceof Promise ? s.then((f) => Vp(f, r)) : Vp(s, r);
  };
});
function Vp(n, r) {
  return n.value === void 0 && (n.value = r.defaultValue), n;
}
var b2 = /* @__PURE__ */ k("$ZodPrefault", (n, r) => {
  ht.init(n, r), n._zod.optin = "defaulted", Je(n, "values", (u) => u.def.innerType._zod.values), n._zod.parse = (u, o) => (o.direction === "backward" || u.value === void 0 && (u.value = r.defaultValue), r.innerType._zod.run(u, o));
}), S2 = /* @__PURE__ */ k("$ZodNonOptional", (n, r) => {
  ht.init(n, r), Je(n, "values", (u) => {
    const o = u.def.innerType._zod.values;
    return o ? new Set([...o].filter((s) => s !== void 0)) : void 0;
  }), n._zod.parse = (u, o) => {
    const s = r.innerType._zod.run(u, o);
    return s instanceof Promise ? s.then((f) => Zp(f, n)) : Zp(s, n);
  };
});
function Zp(n, r) {
  return !n.issues.length && n.value === void 0 && n.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: n.value,
    inst: r
  }), n;
}
function Bp(n, r, u, o) {
  return r.issues.length ? (n.value = u.catchValue({
    ...r,
    value: n.value,
    error: { issues: r.issues.map((s) => nu(s, o, sr())) },
    input: n.value
  }), n) : (n.value = r.value, r.memo && (n.memo = !0), n);
}
var E2 = /* @__PURE__ */ k("$ZodCatch", (n, r) => {
  ht.init(n, r), Je(n, "optin", (u) => u.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Je(n, "optout", (u) => u.def.innerType._zod.optout), Je(n, "values", (u) => u.def.innerType._zod.values), n._zod.parse = (u, o) => {
    if (o.direction === "backward") return r.innerType._zod.run(u, o);
    const s = r.innerType._zod.run({
      value: u.value,
      issues: []
    }, o);
    return s instanceof Promise ? s.then((f) => Bp(u, f, r, o)) : Bp(u, s, r, o);
  };
}), O2 = /* @__PURE__ */ k("$ZodPipe", (n, r) => {
  ht.init(n, r), Je(n, "values", (u) => u.def.in._zod.values), Je(n, "optin", (u) => u.def.in._zod.optin), Je(n, "optout", (u) => u.def.out._zod.optout), Je(n, "propValues", (u) => u.def.in._zod.propValues), n._zod.parse = (u, o) => {
    if (o.direction === "backward") {
      const f = r.out._zod.run(u, o);
      return f instanceof Promise ? f.then((d) => Fo(d, r.in, o)) : Fo(f, r.in, o);
    }
    const s = r.in._zod.run(u, o);
    return s instanceof Promise ? s.then((f) => Fo(f, r.out, o)) : Fo(s, r.out, o);
  };
});
function Fo(n, r, u) {
  return n.issues.some((o) => o.code !== "unrecognized_keys") ? (n.aborted = !0, n) : r._zod.run({
    value: n.value,
    issues: n.issues
  }, u);
}
var z2 = /* @__PURE__ */ k("$ZodReadonly", (n, r) => {
  ht.init(n, r), Je(n, "propValues", (u) => u.def.innerType._zod.propValues), Je(n, "values", (u) => u.def.innerType._zod.values), Je(n, "optin", (u) => u.def.innerType?._zod?.optin), Je(n, "optout", (u) => u.def.innerType?._zod?.optout), n._zod.parse = (u, o) => {
    if (o.direction === "backward") return r.innerType._zod.run(u, o);
    const s = r.innerType._zod.run(u, o);
    return s instanceof Promise ? s.then(Hp) : Hp(s);
  };
});
function Hp(n) {
  return n.memo || (n.value = Object.freeze(n.value)), n;
}
var A2 = /* @__PURE__ */ k("$ZodCustom", (n, r) => {
  an.init(n, r), ht.init(n, r), n._zod.parse = (u, o) => u, n._zod.check = (u) => {
    const o = u.value, s = r.fn(o);
    if (s instanceof Promise) return s.then((f) => $p(f, u, o, n));
    $p(s, u, o, n);
  };
});
function $p(n, r, u, o) {
  if (!n) {
    const s = {
      code: "custom",
      input: u,
      inst: o,
      path: [...o._zod.def.path ?? []],
      continue: !o._zod.def.abort
    };
    o._zod.def.params && (s.params = o._zod.def.params), r.issues.push(mi(s));
  }
}
var T2 = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, qd = "~memo", Lp = [];
function q_(n) {
  return n !== null && typeof n == "object";
}
function bd(n) {
  return n.map((r) => r.path ? {
    ...r,
    path: r.path.slice()
  } : { ...r });
}
var k_ = /* @__PURE__ */ new WeakMap(), ai = 0, nc = 1, ii = 2;
function ac(n, r, u) {
  const o = k_.get(n);
  if (o !== void 0) return o ? ii : ai;
  if (r.has(n)) return ii;
  r.add(n);
  let s = ai;
  const f = (p) => {
    if (s !== ii && p?._zod) {
      const b = ac(p, r, u);
      b > s && (s = b);
    }
  }, d = (p, b) => {
    let S = ai;
    for (const _ of Reflect.ownKeys(p)) {
      const N = Object.getOwnPropertyDescriptor(p, _);
      if (b && !N.enumerable) continue;
      const j = N.get ? nc : N.value?._zod ? ac(N.value, r, u) : ai;
      j > S && (S = j);
    }
    return S;
  }, m = (p) => {
    p > s && (s = p);
  }, h = n._zod.def;
  switch (h.type) {
    case "object": {
      const p = y_(h);
      m(p ? d(p, !0) : nc), f(h.catchall);
      break;
    }
    case "array":
      f(h.element);
      break;
    case "tuple":
      for (const p of h.items) f(p);
      f(h.rest);
      break;
    case "record":
    case "map":
      f(h.keyType), f(h.valueType);
      break;
    case "set":
      f(h.valueType);
      break;
    case "union":
      for (const p of h.options) f(p);
      break;
    case "intersection":
      f(h.left), f(h.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      f(h.innerType);
      break;
    case "pipe":
      f(h.in), f(h.out);
      break;
    case "function":
      f(h.input), f(h.output);
      break;
    case "lazy": {
      const p = h._cachedInner ?? (u ? n._zod.innerType : void 0);
      m(p ? ac(p, r, !1) : nc);
      break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const p in h) {
        const b = Object.getOwnPropertyDescriptor(h, p);
        if (!b || b.get) continue;
        const S = b.value;
        if (!(!S || typeof S != "object")) {
          if (S._zod) f(S);
          else if (Array.isArray(S)) for (const _ of S) f(_);
        }
      }
  }
  return r.delete(n), N2(n, s);
}
function N2(n, r) {
  return r !== nc && k_.set(n, r === ii), r;
}
function C2(n, r) {
  let u = n.buckets.get(r);
  return u || (u = /* @__PURE__ */ new WeakMap(), n.buckets.set(r, u)), u;
}
var Ko, Jo = [], R2 = {
  alloc(n, r, u) {
    const o = Ko;
    if (!o) return u;
    Ko = void 0;
    const s = {
      value: u,
      issues: null
    };
    return o.set(r.value, s), Jo.push(s), u;
  },
  guard(n) {
    var r;
    (r = n._zod).deferred ?? (r.deferred = []), n._zod.deferred.push(() => {
      const u = n._zod.parse, o = (s, f) => {
        if (f.direction !== "backward" && D2(f, s.value)) throw new T2();
        return u(s, f);
      };
      n._zod.parse = o, n._zod.run === u && (n._zod.run = o);
    });
  },
  attach(n) {
    var r;
    let u, o = !1, s, f;
    (r = n._zod).deferred ?? (r.deferred = []), n._zod.deferred.push(() => {
      const d = n._zod.parse, m = (h, p) => {
        if (u === void 0) {
          const J = ac(n, /* @__PURE__ */ new Set(), !1);
          if (J === ai)
            return n._zod.parse = d, n._zod.run === m && (n._zod.run = d), d(h, p);
          J === ii || o ? u = !0 : o = !0;
        }
        const b = h.value;
        if (!q_(b)) return d(h, p);
        let S = p[qd];
        S || (S = {
          buckets: /* @__PURE__ */ new WeakMap(),
          backEdges: void 0
        }, p[qd] = S);
        let _;
        s === p ? _ = f : (_ = C2(S, n), s = p, f = _);
        const N = _.get(b);
        if (N)
          return h.value = N.value, N.issues ? N.issues.length && h.issues.push(...bd(N.issues)) : (h.memo = !0, S.backEdges ?? (S.backEdges = /* @__PURE__ */ new WeakSet()), S.backEdges.add(N.value)), h;
        Ko = _;
        const j = Jo.length, B = d(h, p);
        Ko = void 0;
        const P = Jo.length > j ? Jo.pop() : void 0;
        return B instanceof Promise ? B.then((J) => (P && (P.issues = J.issues.length ? bd(J.issues) : Lp), J)) : (P && (P.issues = B.issues.length ? bd(B.issues) : Lp), B);
      };
      n._zod.parse = m, n._zod.run === d && (n._zod.run = m);
    });
  }
};
function w2() {
  return R2;
}
function D2(n, r) {
  const u = n[qd]?.backEdges;
  return u !== void 0 && q_(r) && u.has(r);
}
var x2 = () => {
  const n = {
    string: {
      unit: "characters",
      verb: "to have"
    },
    file: {
      unit: "bytes",
      verb: "to have"
    },
    array: {
      unit: "items",
      verb: "to have"
    },
    set: {
      unit: "items",
      verb: "to have"
    },
    map: {
      unit: "entries",
      verb: "to have"
    }
  };
  function r(f) {
    return n[f] ?? null;
  }
  const u = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, o = { nan: "NaN" };
  function s(f, d) {
    return f === "number" && typeof d == "number" && !Number.isFinite(d) ? String(d) : o[f] ?? f;
  }
  return (f) => {
    switch (f.code) {
      case "invalid_type":
        return `Invalid input: expected ${s(f.expected)}, received ${s(lA(f.input), f.input)}`;
      case "invalid_value":
        return f.values.length === 1 ? `Invalid input: expected ${S_(f.values[0])}` : `Invalid option: expected one of ${zp(f.values, "|")}`;
      case "too_big": {
        const d = f.exact ? "exactly " : f.inclusive ? "<=" : "<", m = r(f.origin);
        return m ? `Too big: expected ${f.origin ?? "value"} to have ${d}${f.maximum.toString()} ${m.unit ?? "elements"}` : `Too big: expected ${f.origin ?? "value"} to be ${d}${f.maximum.toString()}`;
      }
      case "too_small": {
        const d = f.exact ? "exactly " : f.inclusive ? ">=" : ">", m = r(f.origin);
        return m ? `Too small: expected ${f.origin} to have ${d}${f.minimum.toString()} ${m.unit}` : `Too small: expected ${f.origin} to be ${d}${f.minimum.toString()}`;
      }
      case "invalid_format": {
        const d = f;
        return d.format === "starts_with" ? `Invalid string: must start with "${d.prefix}"` : d.format === "ends_with" ? `Invalid string: must end with "${d.suffix}"` : d.format === "includes" ? `Invalid string: must include "${d.includes}"` : d.format === "regex" ? `Invalid string: must match pattern ${d.pattern}` : `Invalid ${u[d.format] ?? f.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${f.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${f.keys.length > 1 ? "s" : ""}: ${zp(f.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${f.origin}`;
      case "invalid_union":
        return f.options && Array.isArray(f.options) && f.options.length > 0 ? `Invalid discriminator value. Expected ${f.options.map((d) => `'${d}'`).join(" | ")}` : f.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${f.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function M2() {
  return { localeError: x2() };
}
var qp, j2 = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(n, ...r) {
    const u = r[0];
    return this._map.set(n, u), u && typeof u == "object" && "id" in u && this._idmap.set(u.id, n), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(n) {
    const r = this._map.get(n);
    return r && typeof r == "object" && "id" in r && this._idmap.delete(r.id), this._map.delete(n), this;
  }
  get(n) {
    const r = n._zod.parent;
    if (r) {
      const u = { ...this.get(r) ?? {} };
      delete u.id;
      const o = {
        ...u,
        ...this._map.get(n)
      };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(n);
  }
  has(n) {
    return this._map.has(n);
  }
};
function U2() {
  return new j2();
}
(qp = globalThis).__zod_globalRegistry ?? (qp.__zod_globalRegistry = U2());
var ri = globalThis.__zod_globalRegistry;
function Y_(n) {
  return n.checks && (n.checks = [...n.checks]), n;
}
// @__NO_SIDE_EFFECTS__
function V2(n, r) {
  return new n(Y_({
    type: "string",
    ..._e(r)
  }));
}
// @__NO_SIDE_EFFECTS__
function G_(n, r) {
  return new n({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function Z2(n, r) {
  return new n({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function B2(n, r) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function H2(n, r) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function $2(n, r) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function L2(n, r) {
  return new n({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function q2(n, r) {
  return new n({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function k2(n, r) {
  return new n({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function Y2(n, r) {
  return new n({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function G2(n, r) {
  return new n({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function X2(n, r) {
  return new n({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function Q2(n, r) {
  return new n({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function F2(n, r) {
  return new n({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function K2(n, r) {
  return new n({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function J2(n, r) {
  return new n({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function I2(n, r) {
  return new n({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function P2(n, r) {
  return new n({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function W2(n, r) {
  return new n({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function eN(n, r) {
  return new n({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function tN(n, r) {
  return new n({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function nN(n, r) {
  return new n({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function aN(n, r) {
  return new n({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function rN(n, r) {
  return new n({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function lN(n, r) {
  return new n({
    type: "string",
    format: "date",
    check: "string_format",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function uN(n, r) {
  return new n({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function iN(n, r) {
  return new n({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function oN(n, r) {
  return new n(Y_({
    type: "number",
    checks: [],
    ..._e(r)
  }));
}
// @__NO_SIDE_EFFECTS__
function cN(n, r) {
  return new n({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function sN(n, r) {
  return new n({
    type: "boolean",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function fN(n) {
  return new n({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function dN(n, r) {
  return new n({
    type: "never",
    ..._e(r)
  });
}
// @__NO_SIDE_EFFECTS__
function kp(n, r) {
  return new w_({
    check: "less_than",
    ..._e(r),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Sd(n, r) {
  return new w_({
    check: "less_than",
    ..._e(r),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Yp(n, r) {
  return new D_({
    check: "greater_than",
    ..._e(r),
    value: n,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ed(n, r) {
  return new D_({
    check: "greater_than",
    ..._e(r),
    value: n,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Gp(n, r) {
  return new sT({
    check: "multiple_of",
    ..._e(r),
    value: n
  });
}
// @__NO_SIDE_EFFECTS__
function X_(n, r) {
  return new dT({
    check: "max_length",
    ..._e(r),
    maximum: n
  });
}
// @__NO_SIDE_EFFECTS__
function vc(n, r) {
  return new vT({
    check: "min_length",
    ..._e(r),
    minimum: n
  });
}
// @__NO_SIDE_EFFECTS__
function Q_(n, r) {
  return new mT({
    check: "length_equals",
    ..._e(r),
    length: n
  });
}
// @__NO_SIDE_EFFECTS__
function vN(n, r) {
  return new hT({
    check: "string_format",
    format: "regex",
    ..._e(r),
    pattern: n
  });
}
// @__NO_SIDE_EFFECTS__
function mN(n) {
  return new yT({
    check: "string_format",
    format: "lowercase",
    ..._e(n)
  });
}
// @__NO_SIDE_EFFECTS__
function hN(n) {
  return new pT({
    check: "string_format",
    format: "uppercase",
    ..._e(n)
  });
}
// @__NO_SIDE_EFFECTS__
function yN(n, r) {
  return new gT({
    check: "string_format",
    format: "includes",
    ..._e(r),
    includes: n
  });
}
// @__NO_SIDE_EFFECTS__
function pN(n, r) {
  return new _T({
    check: "string_format",
    format: "starts_with",
    ..._e(r),
    prefix: n
  });
}
// @__NO_SIDE_EFFECTS__
function gN(n, r) {
  return new bT({
    check: "string_format",
    format: "ends_with",
    ..._e(r),
    suffix: n
  });
}
// @__NO_SIDE_EFFECTS__
function au(n) {
  return new ST({
    check: "overwrite",
    tx: n
  });
}
// @__NO_SIDE_EFFECTS__
function _N(n) {
  return /* @__PURE__ */ au((r) => r.normalize(n));
}
// @__NO_SIDE_EFFECTS__
function bN() {
  return /* @__PURE__ */ au((n) => n.trim());
}
// @__NO_SIDE_EFFECTS__
function SN() {
  return /* @__PURE__ */ au((n) => n.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function EN() {
  return /* @__PURE__ */ au((n) => n.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ON() {
  return /* @__PURE__ */ au((n) => Xz(n));
}
// @__NO_SIDE_EFFECTS__
function zN(n, r, u) {
  return new n({
    type: "array",
    element: r,
    ..._e(u)
  });
}
// @__NO_SIDE_EFFECTS__
function AN(n, r, u) {
  return new n({
    type: "custom",
    check: "custom",
    fn: r,
    ..._e(u)
  });
}
// @__NO_SIDE_EFFECTS__
function TN(n, r) {
  const u = /* @__PURE__ */ NN((o) => (o.addIssue = (s) => {
    if (typeof s == "string") o.issues.push(mi(s, o.value, u._zod.def));
    else {
      const f = s;
      f.fatal && (f.continue = !1), f.code ?? (f.code = "custom"), "input" in f || (f.input = o.value), f.inst ?? (f.inst = u), f.continue ?? (f.continue = !u._zod.def.abort), o.issues.push(mi(f));
    }
  }, n(o.value, o)), r);
  return u;
}
// @__NO_SIDE_EFFECTS__
function NN(n, r) {
  const u = new an({
    check: "custom",
    ..._e(r)
  });
  return u._zod.check = n, u;
}
function oi(n, ...r) {
  for (const u of r) for (const o of Reflect.ownKeys(u)) Object.prototype.propertyIsEnumerable.call(u, o) && Xr(n, o, u[o]);
  return n;
}
function F_(n) {
  let r = n?.target ?? "draft-2020-12";
  return r === "draft-4" && (r = "draft-04"), r === "draft-7" && (r = "draft-07"), {
    processors: n.processors ?? {},
    metadataRegistry: n?.metadata ?? ri,
    target: r,
    unrepresentable: n?.unrepresentable ?? "throw",
    override: n?.override ?? (() => {
    }),
    io: n?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: n?.cycles ?? "ref",
    reused: n?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: n?.external ?? void 0
  };
}
function ru(n, r, u, o, s) {
  const f = typeof r.unrepresentable == "function" ? r.unrepresentable({
    zodSchema: n,
    path: o.path,
    message: s
  }) : r.unrepresentable;
  if (f === "any") return !1;
  if (f === void 0 || f === "throw") throw new Error(s);
  return Object.assign(u, f), !0;
}
function Ht(n, r, u = {
  path: [],
  schemaPath: []
}) {
  var o;
  const s = n._zod.def, f = r.seen.get(n);
  if (f)
    return f.count++, u.schemaPath.includes(n) && (f.cycle = u.path), f.schema;
  const d = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: u.path
  };
  r.seen.set(n, d), r.sharedDefsExtractedFor = void 0, r.sharedEmitDoneFor = void 0;
  const m = n._zod.toJSONSchema?.();
  if (m) d.schema = m;
  else {
    const p = {
      ...u,
      schemaPath: [...u.schemaPath, n],
      path: u.path
    };
    if (n._zod.processJSONSchema) n._zod.processJSONSchema(r, d.schema, p);
    else {
      const S = d.schema, _ = r.processors[s.type];
      if (!_) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
      _(n, r, S, p);
    }
    const b = n._zod.parent;
    b && (d.ref || (d.ref = b), Ht(b, r, p), r.seen.get(b).isParent = !0);
  }
  const h = r.metadataRegistry.get(n);
  return h && oi(d.schema, h), r.io === "input" && Qt(n) && (delete d.schema.examples, delete d.schema.default), r.io === "input" && "_prefault" in d.schema && ((o = d.schema).default ?? (o.default = d.schema._prefault)), delete d.schema._prefault, r.seen.get(n).schema;
}
function Xp(n) {
  return n.replace(/~/g, "~0").replace(/\//g, "~1");
}
function K_(n, r) {
  const u = n.seen.get(r);
  if (!u) throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (n.external && n.sharedDefsExtractedFor === n.external) return;
  const o = /* @__PURE__ */ new Map();
  for (const d of n.seen.entries()) {
    const m = n.metadataRegistry.get(d[0])?.id;
    if (m) {
      const h = o.get(m);
      if (h && h !== d[0]) throw new Error(`Duplicate schema id "${m}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      o.set(m, d[0]);
    }
  }
  const s = (d) => {
    const m = n.target === "draft-2020-12" ? "$defs" : "definitions";
    if (n.external) {
      const S = n.external.registry.get(d[0])?.id, _ = n.external.uri ?? ((j) => j);
      if (S) return { ref: _(S) };
      const N = d[1].defId ?? d[1].schema.id ?? `schema${n.counter++}`;
      return d[1].defId = N, {
        defId: N,
        ref: `${_("__shared")}#/${m}/${Xp(N)}`
      };
    }
    const h = "#", p = `${h}/${m}/`;
    if (d[1] === u && !d[1].schema.id) return { ref: h };
    const b = d[1].schema.id ?? `__schema${n.counter++}`;
    return {
      defId: b,
      ref: p + Xp(b)
    };
  }, f = (d) => {
    if (d[1].schema.$ref) return;
    const m = d[1], { ref: h, defId: p } = s(d);
    m.def = { ...m.schema }, p && (m.defId = p);
    const b = m.schema;
    for (const S in b) delete b[S];
    b.$ref = h;
  };
  if (n.cycles === "throw") for (const d of n.seen.entries()) {
    const m = d[1];
    if (m.cycle) throw new Error(`Cycle detected: #/${m.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const d of n.seen.entries()) {
    const m = d[1];
    if (r === d[0]) {
      f(d);
      continue;
    }
    if (n.external) {
      const h = n.external.registry.get(d[0])?.id;
      if (r !== d[0] && h) {
        f(d);
        continue;
      }
    }
    if (n.metadataRegistry.get(d[0])?.id) {
      f(d);
      continue;
    }
    if (m.cycle) {
      f(d);
      continue;
    }
    m.count > 1 && n.reused === "ref" && f(d);
  }
  n.external && (n.sharedDefsExtractedFor = n.external);
}
function J_(n) {
  const r = n.anyOf;
  if (!Array.isArray(r) || r.length === 0 || n.type !== void 0) return;
  const u = [];
  for (const o of r) {
    if (!o || typeof o != "object") return;
    J_(o);
    const s = Object.keys(o);
    if (s.length !== 1 || s[0] !== "type") return;
    const f = o.type;
    for (const d of Array.isArray(f) ? f : [f]) {
      if (typeof d != "string") return;
      u.includes(d) || u.push(d);
    }
  }
  delete n.anyOf, n.type = u.length === 1 ? u[0] : u;
}
var I_ = /* @__PURE__ */ new Set([
  "type",
  "properties",
  "required",
  "additionalProperties"
]), Qp = ["oneOf", "anyOf"];
function Fp(n) {
  const r = n.additionalProperties;
  return r === void 0 || r === !1 || typeof r != "object" || r === null ? null : Object.keys(r).length ? r : null;
}
function kd(n) {
  const r = [];
  for (const f of n) {
    if (typeof f != "object" || f.type !== "object") return null;
    for (const d in f) if (!I_.has(d)) return null;
    r.push(f);
  }
  const u = {}, o = /* @__PURE__ */ new Set();
  for (const f of r) {
    for (const d in f.properties) {
      if (Object.prototype.hasOwnProperty.call(u, d)) continue;
      const m = [];
      for (const p of r) {
        const b = p.properties?.[d] ?? Fp(p);
        b != null && (m.some((S) => JSON.stringify(S) === JSON.stringify(b)) || m.push(b));
      }
      const h = m.length === 1 ? m[0] : kd(m) ?? { allOf: m };
      Xr(u, d, h);
    }
    for (const d of f.required ?? []) o.add(d);
  }
  const s = {
    type: "object",
    properties: u
  };
  if (o.size && (s.required = [...o]), r.every((f) => f.additionalProperties === !1)) s.additionalProperties = !1;
  else {
    const f = [];
    for (const d of r) {
      const m = Fp(d);
      m && !f.some((h) => JSON.stringify(h) === JSON.stringify(m)) && f.push(m);
    }
    f.length === 1 ? s.additionalProperties = f[0] : f.length > 1 && (s.additionalProperties = { allOf: f });
  }
  return s;
}
function CN(n) {
  const r = n.allOf;
  if (!Array.isArray(r) || r.length < 2) return;
  for (const s of I_) if (s in n) return;
  const u = r.filter((s) => Qp.some((f) => Array.isArray(s[f])));
  let o = null;
  if (!u.length) o = kd(r);
  else {
    const s = u[0], f = Qp.find((h) => Array.isArray(s[h]));
    if (Object.keys(s).length !== 1) return;
    const d = r.filter((h) => h !== s), m = s[f].map((h) => kd([...d, h]));
    if (m.some((h) => !h)) return;
    o = { [f]: m };
  }
  o && (delete n.allOf, oi(n, o));
}
function P_(n, r) {
  const u = n.seen.get(r);
  if (!u) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const o = (m) => {
    const h = n.seen.get(m);
    if (h.ref === null) return;
    const p = h.def ?? h.schema, b = { ...p }, S = h.ref;
    if (h.ref = null, S) {
      o(S);
      const N = n.seen.get(S), j = N.schema;
      if (j.$ref && (n.target === "draft-07" || n.target === "draft-04" || n.target === "openapi-3.0") ? (p.allOf = p.allOf ?? [], p.allOf.push(j)) : oi(p, j), oi(p, b), m._zod.parent === S) for (const B in p)
        B === "$ref" || B === "allOf" || B in b || delete p[B];
      if (j.$ref && N.def) for (const B in p)
        B === "$ref" || B === "allOf" || B in N.def && JSON.stringify(p[B]) === JSON.stringify(N.def[B]) && delete p[B];
    }
    const _ = m._zod.parent;
    if (_ && _ !== S) {
      o(_);
      const N = n.seen.get(_);
      if (N?.schema.$ref && (p.$ref = N.schema.$ref, N.def))
        for (const j in p)
          j === "$ref" || j === "allOf" || j in N.def && JSON.stringify(p[j]) === JSON.stringify(N.def[j]) && delete p[j];
    }
    n.override({
      zodSchema: m,
      jsonSchema: p,
      path: h.path ?? []
    });
  };
  if (!n.external || n.sharedEmitDoneFor !== n.external) {
    for (const m of [...n.seen.entries()].reverse()) o(m[0]);
    if (n.target !== "openapi-3.0") for (const m of n.seen.entries()) J_(m[1].def ?? m[1].schema);
    for (const m of n.deferred) m();
    if (n.intersections.length) {
      const m = /* @__PURE__ */ new Map();
      for (const h of n.seen.values()) for (const p of [h.schema, h.def]) {
        const b = p?.allOf;
        if (!Array.isArray(b)) continue;
        const S = m.get(b);
        S ? S.push(p) : m.set(b, [p]);
      }
      for (const h of n.intersections) for (const p of m.get(h) ?? []) CN(p);
    }
  }
  const s = {};
  if (n.target === "draft-2020-12" ? s.$schema = "https://json-schema.org/draft/2020-12/schema" : n.target === "draft-07" ? s.$schema = "http://json-schema.org/draft-07/schema#" : n.target === "draft-04" ? s.$schema = "http://json-schema.org/draft-04/schema#" : n.target, n.external?.uri) {
    const m = n.external.registry.get(r)?.id;
    if (!m) throw new Error("Schema is missing an `id` property");
    s.$id = n.external.uri(m);
  }
  oi(s, u.defId ? u.schema : u.def ?? u.schema);
  const f = n.metadataRegistry.get(r)?.id;
  f !== void 0 && s.id === f && delete s.id;
  const d = n.external?.defs ?? {};
  if (!n.external || n.sharedEmitDoneFor !== n.external) for (const m of n.seen.entries()) {
    const h = m[1];
    h.def && h.defId && (h.def.id === h.defId && delete h.def.id, Xr(d, h.defId, h.def));
  }
  n.external && (n.sharedEmitDoneFor = n.external), n.external || Object.keys(d).length > 0 && (n.target === "draft-2020-12" ? s.$defs = d : s.definitions = d);
  try {
    const m = JSON.parse(JSON.stringify(s));
    return Object.defineProperty(m, "~standard", {
      value: {
        ...r["~standard"],
        jsonSchema: {
          input: mc(r, "input", n.processors),
          output: mc(r, "output", n.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), m;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Qt(n, r) {
  const u = r ?? { seen: /* @__PURE__ */ new Set() };
  if (u.seen.has(n)) return !1;
  u.seen.add(n);
  const o = n._zod.def;
  if (o.type === "transform") return !0;
  if (o.type === "array") return Qt(o.element, u);
  if (o.type === "set") return Qt(o.valueType, u);
  if (o.type === "lazy") return Qt(o.getter(), u);
  if (o.type === "promise" || o.type === "optional" || o.type === "nonoptional" || o.type === "nullable" || o.type === "readonly" || o.type === "default" || o.type === "prefault" || o.type === "catch") return Qt(o.innerType, u);
  if (o.type === "intersection") return Qt(o.left, u) || Qt(o.right, u);
  if (o.type === "record" || o.type === "map") return Qt(o.keyType, u) || Qt(o.valueType, u);
  if (o.type === "pipe")
    return n._zod.traits.has("$ZodCodec") ? !0 : Qt(o.in, u) || Qt(o.out, u);
  if (o.type === "object") {
    for (const s in o.shape) if (Qt(o.shape[s], u)) return !0;
    return !1;
  }
  if (o.type === "union") {
    for (const s of o.options) if (Qt(s, u)) return !0;
    return !1;
  }
  if (o.type === "tuple") {
    for (const s of o.items) if (Qt(s, u)) return !0;
    return !!(o.rest && Qt(o.rest, u));
  }
  return !1;
}
var RN = (n, r = {}) => (u) => {
  const o = F_({
    ...u,
    processors: r
  });
  return Ht(n, o), K_(o, n), P_(o, n);
}, mc = (n, r, u = {}) => (o) => {
  const { libraryOptions: s, target: f } = o ?? {}, d = F_({
    ...s ?? {},
    target: f,
    io: r,
    processors: u
  });
  return Ht(n, d), K_(d, n), P_(d, n);
}, Jl = (n, r, u) => {
  (n[r] === void 0 || u > n[r]) && (n[r] = u);
}, Il = (n, r, u) => {
  (n[r] === void 0 || u < n[r]) && (n[r] = u);
}, Kp = (n, r) => {
  Jl(n, "minimum", r), Il(n, "maximum", r);
}, W_ = (n, r) => {
  n.multipleOf ?? (n.multipleOf = []), n.multipleOf.includes(r) || n.multipleOf.push(r);
}, eb = (n, r) => {
  n.patterns ?? (n.patterns = /* @__PURE__ */ new Set()), n.patterns.add(r);
}, tb = (n, r) => {
  n.mime = n.mime ? n.mime.filter((u) => r.includes(u)) : [...r];
}, nb = (n, r) => {
  n.format = r, r.includes("int") && (n.isInt = !0);
}, Jp = (n, r) => Jl(n, "minimum", r.minimum), Ip = (n, r) => Il(n, "maximum", r.maximum), Pp = (n) => (r, u) => {
  nb(r, u.format);
  const [o, s] = n[u.format];
  Jl(r, "minimum", o), Il(r, "maximum", s);
}, wN = {
  greater_than: (n, r) => Jl(n, r.inclusive ? "minimum" : "exclusiveMinimum", r.value),
  less_than: (n, r) => Il(n, r.inclusive ? "maximum" : "exclusiveMaximum", r.value),
  multiple_of: (n, r) => W_(n, r.value),
  number_format: Pp(E_),
  bigint_format: Pp(Jz),
  min_length: Jp,
  max_length: Ip,
  length_equals: (n, r) => Kp(n, r.length),
  min_size: Jp,
  max_size: Ip,
  size_equals: (n, r) => Kp(n, r.size),
  string_format: (n, r) => {
    nb(n, r.format), r.pattern && eb(n, r.pattern), (r.format === "base64" || r.format === "base64url") && (n.contentEncoding = r.format), (r.local || r.precision === -1) && (n.laxFormat = !0);
  },
  mime_type: (n, r) => tb(n, r.mime)
};
function aa(n) {
  const r = {}, u = n._zod.def, o = n._zod.traits.has("$ZodCheck") ? [n, ...u.checks ?? []] : u.checks ?? [];
  for (const f of o) wN[f._zod.def.check]?.(r, f._zod.def);
  const s = n._zod.bag;
  s.minimum !== void 0 && Jl(r, "minimum", s.minimum), s.exclusiveMinimum !== void 0 && Jl(r, "exclusiveMinimum", s.exclusiveMinimum), s.maximum !== void 0 && Il(r, "maximum", s.maximum), s.exclusiveMaximum !== void 0 && Il(r, "exclusiveMaximum", s.exclusiveMaximum), s.multipleOf !== void 0 && W_(r, s.multipleOf), s.format !== void 0 && (r.format ?? (r.format = s.format), s.format.includes("int") && (r.isInt = !0)), s.mime && tb(r, s.mime);
  for (const f of s.patterns ?? []) eb(r, f);
  return r;
}
var DN = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
}, xN = /* @__PURE__ */ new Map([[Z_, IA], [Dv, PA]]), MN = (n) => xN.get(n) ?? n, jN = (n, r, u, o) => {
  const s = u;
  s.type = "string";
  const { minimum: f, maximum: d, format: m, patterns: h, contentEncoding: p, laxFormat: b } = aa(n);
  if (typeof f == "number" && (s.minLength = f), typeof d == "number" && (s.maxLength = d), m && (s.format = DN[m] ?? m, s.format === "" && delete s.format, (m === "time" || b) && delete s.format), p && (s.contentEncoding = p), h && h.size > 0) {
    const S = [...h].map(MN);
    S.length === 1 ? s.pattern = S[0].source : S.length > 1 && (s.allOf = [...S.map((_) => ({
      ...r.target === "draft-07" || r.target === "draft-04" || r.target === "openapi-3.0" ? { type: "string" } : {},
      pattern: _.source
    }))]);
  }
}, UN = (n, r, u, o) => {
  const s = u, { minimum: f, maximum: d, multipleOf: m, exclusiveMaximum: h, exclusiveMinimum: p, isInt: b } = aa(n);
  s.type = b ? "integer" : "number";
  const S = typeof p == "number" && p >= (f ?? Number.NEGATIVE_INFINITY), _ = typeof h == "number" && h <= (d ?? Number.POSITIVE_INFINITY), N = r.target === "draft-04" || r.target === "openapi-3.0";
  if (S ? N ? (s.minimum = p, s.exclusiveMinimum = !0) : s.exclusiveMinimum = p : typeof f == "number" && (s.minimum = f), _ ? N ? (s.maximum = h, s.exclusiveMaximum = !0) : s.exclusiveMaximum = h : typeof d == "number" && (s.maximum = d), m) {
    const j = /* @__PURE__ */ new Set();
    for (const J of m) Number.isFinite(J) && J !== 0 ? j.add(Math.abs(J)) : ru(n, r, s, o, `A multipleOf divisor of ${J} cannot be represented in JSON Schema`);
    const [B, ...P] = j;
    B !== void 0 && (s.multipleOf = B), P.length && (s.allOf = [...s.allOf ?? [], ...P.map((J) => ({ multipleOf: J }))]);
  }
}, VN = (n, r, u, o) => {
  u.type = "boolean";
}, ZN = (n, r, u, o) => {
  u.not = {};
}, BN = (n, r, u, o) => {
}, HN = (n, r, u, o) => {
  const s = n._zod.def, f = Zd(s.entries);
  if (f.length === 0) {
    u.not = {};
    return;
  }
  f.every((d) => typeof d == "number") && (u.type = "number"), f.every((d) => typeof d == "string") && (u.type = "string"), u.enum = f;
}, $N = (n, r, u, o) => {
  ru(n, r, u, o, "Custom types cannot be represented in JSON Schema");
}, LN = (n, r, u, o) => {
  ru(n, r, u, o, "Transforms cannot be represented in JSON Schema");
}, qN = (n, r, u, o) => {
  const s = u, f = n._zod.def, { minimum: d, maximum: m } = aa(n);
  typeof d == "number" && (s.minItems = d), typeof m == "number" && (s.maxItems = m), s.type = "array", s.items = Ht(f.element, r, {
    ...o,
    path: [...o.path, "items"]
  });
};
function Yd(n) {
  const r = n._zod.def;
  return r.type === "pipe" && r.in._zod.traits.has("$ZodTransform") ? Yd(r.out) : r.type === "catch" ? Yd(r.innerType) : n._zod.optin;
}
var kN = (n, r, u, o) => {
  const s = u, f = n._zod.def, d = f.shape;
  if (Object.getOwnPropertySymbols(d).length && ru(n, r, s, o, "Symbol keys cannot be represented in JSON Schema")) return;
  s.type = "object", s.properties = {};
  for (const h in d) Xr(s.properties, h, Ht(d[h], r, {
    ...o,
    path: [
      ...o.path,
      "properties",
      h
    ]
  }));
  const m = [];
  for (const h of Object.keys(d)) {
    const p = f.shape[h];
    (r.io === "input" ? Yd(p) === void 0 : p._zod.optout === void 0) && m.push(h);
  }
  m.length > 0 && (s.required = m), f.catchall?._zod.def.type === "never" ? s.additionalProperties = !1 : f.catchall ? f.catchall && (s.additionalProperties = Ht(f.catchall, r, {
    ...o,
    path: [...o.path, "additionalProperties"]
  })) : r.io === "output" && (s.additionalProperties = !1);
}, YN = (n, r, u, o) => {
  const s = n._zod.def, f = s.inclusive === !1, d = s.options.map((m, h) => Ht(m, r, {
    ...o,
    path: [
      ...o.path,
      f ? "oneOf" : "anyOf",
      h
    ]
  }));
  f ? u.oneOf = d : u.anyOf = d;
}, GN = (n, r, u, o) => {
  const s = n._zod.def, f = Ht(s.left, r, {
    ...o,
    path: [
      ...o.path,
      "allOf",
      0
    ]
  }), d = Ht(s.right, r, {
    ...o,
    path: [
      ...o.path,
      "allOf",
      1
    ]
  }), m = (p) => "allOf" in p && Object.keys(p).length === 1, h = [...m(f) ? f.allOf : [f], ...m(d) ? d.allOf : [d]];
  u.allOf = h, r.intersections.push(h);
}, XN = (n, r, u, o) => {
  const s = n._zod.def, f = Ht(s.innerType, r, o), d = r.seen.get(n);
  r.target === "openapi-3.0" ? (d.ref = s.innerType, u.nullable = !0) : u.anyOf = [f, { type: "null" }];
}, QN = (n, r, u, o) => {
  const s = n._zod.def;
  Ht(s.innerType, r, o);
  const f = r.seen.get(n);
  f.ref = s.innerType;
}, xv = /* @__PURE__ */ Symbol();
function ab(n, r, u, o, s) {
  let f = !1;
  const d = JSON.stringify(n, (m, h) => typeof h != "bigint" ? h : (f = !0, null));
  return f ? (ru(r, u, o, s, "BigInt defaults cannot be represented in JSON Schema"), xv) : JSON.parse(d);
}
var FN = (n, r, u, o) => {
  const s = n._zod.def;
  Ht(s.innerType, r, o);
  const f = r.seen.get(n);
  f.ref = s.innerType;
  const d = ab(s.defaultValue, n, r, u, o);
  d !== xv && (u.default = d);
}, KN = (n, r, u, o) => {
  const s = n._zod.def;
  Ht(s.innerType, r, o);
  const f = r.seen.get(n);
  if (f.ref = s.innerType, r.io !== "input") return;
  const d = ab(s.defaultValue, n, r, u, o);
  d !== xv && (u._prefault = d);
}, JN = (n, r, u, o) => {
  const s = n._zod.def;
  Ht(s.innerType, r, o);
  const f = r.seen.get(n);
  f.ref = s.innerType;
  let d;
  try {
    d = s.catchValue(void 0);
  } catch {
    ru(n, r, u, o, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  u.default = d;
}, IN = (n, r, u, o) => {
  const s = n._zod.def, f = s.in._zod.traits.has("$ZodTransform"), d = r.io === "input" ? f ? s.out : s.in : s.out;
  Ht(d, r, o);
  const m = r.seen.get(n);
  m.ref = d;
}, PN = (n, r, u, o) => {
  const s = n._zod.def;
  Ht(s.innerType, r, o);
  const f = r.seen.get(n);
  f.ref = s.innerType, u.readOnly = !0;
}, rb = (n, r, u, o) => {
  const s = n._zod.def;
  Ht(s.innerType, r, o);
  const f = r.seen.get(n);
  f.ref = s.innerType;
}, Wp = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Io(n, r, u) {
  Object.defineProperty(n, r, {
    configurable: !0,
    enumerable: !1,
    get() {
      const o = u(this);
      return Object.defineProperty(this, r, {
        value: o,
        configurable: !0,
        writable: !0
      }), o;
    },
    set(o) {
      Object.defineProperty(this, r, {
        value: o,
        configurable: !0,
        writable: !0
      });
    }
  });
}
var WN = (n, r) => {
  gA.init(n, r), n.name = "ZodError";
  const u = Object.getPrototypeOf(n);
  Wp.has(u) || (Wp.add(u), Io(u, "format", (o) => (s) => SA(o, s)), Io(u, "flatten", (o) => (s) => bA(o, s)), Io(u, "addIssue", (o) => (s) => {
    o.issues.push(s), o.message = JSON.stringify(o.issues, Bd, 2);
  }), Io(u, "addIssues", (o) => (s) => {
    o.issues.push(...s), o.message = JSON.stringify(o.issues, Bd, 2);
  }), Object.defineProperty(u, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, Mn = /* @__PURE__ */ k("ZodError", WN, void 0, { Parent: Error }), eC = /* @__PURE__ */ Av(Mn), tC = /* @__PURE__ */ Tv(Mn), nC = /* @__PURE__ */ Nv(Mn), aC = /* @__PURE__ */ Cv(Mn), rC = /* @__PURE__ */ NA(Mn), lC = /* @__PURE__ */ CA(Mn), uC = /* @__PURE__ */ RA(Mn), iC = /* @__PURE__ */ wA(Mn), oC = /* @__PURE__ */ DA(Mn), cC = /* @__PURE__ */ xA(Mn), sC = /* @__PURE__ */ MA(Mn), fC = /* @__PURE__ */ jA(Mn);
function dC() {
  ra.localeError || sr(M2());
}
function Mv() {
  ra.memoizer || sr({ memoizer: w2() });
}
var yt = /* @__PURE__ */ k("ZodType", (n, r) => (dC(), ht.init(n, r), n.def = r, n.type = r.type, n), {
  check(...n) {
    const r = this.def;
    return this.clone(pn(r, { checks: [...r.checks ?? [], ...n.map((u) => typeof u == "function" ? { _zod: {
      check: u,
      def: { check: "custom" },
      onattach: []
    } } : u)] }), { parent: !0 });
  },
  with(...n) {
    return this.check(...n);
  },
  clone(n, r) {
    return cr(this, n, r);
  },
  brand() {
    return this;
  },
  register(n, r) {
    return n.add(this, r), this;
  },
  refine(n, r) {
    return this.check(c3(n, r));
  },
  superRefine(n, r) {
    return this.check(s3(n, r));
  },
  overwrite(n) {
    return this.check(/* @__PURE__ */ au(n));
  },
  optional() {
    return ng(this);
  },
  exactOptional() {
    return JC(this);
  },
  nullable() {
    return ag(this);
  },
  nullish() {
    return ng(ag(this));
  },
  nonoptional(n) {
    return n3(this, n);
  },
  array() {
    return sb(this);
  },
  or(n) {
    return YC([this, n]);
  },
  and(n) {
    return XC(this, n);
  },
  transform(n) {
    return rg(this, KC(n));
  },
  default(n) {
    return WC(this, n);
  },
  prefault(n) {
    return t3(this, n);
  },
  catch(n) {
    return r3(this, n);
  },
  pipe(n) {
    return rg(this, n);
  },
  readonly() {
    return i3(this);
  },
  describe(n) {
    const r = this.clone();
    return ri.add(r, { description: n }), r;
  },
  meta(...n) {
    if (n.length === 0) return ri.get(this);
    const r = this.clone();
    return ri.add(r, n[0]), r;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(n, ...r) {
    return r.length === 0 ? n(this) : n(this, ...r);
  },
  get "~standard"() {
    return A_(this, "~standard", {
      ...M_(this),
      jsonSchema: {
        input: mc(this, "input"),
        output: mc(this, "output")
      }
    });
  },
  set "~standard"(n) {
    ur(this, "~standard", n);
  },
  parse: function n(r, u) {
    return eC(this, r, u, { callee: n });
  },
  parseAsync: async function n(r, u) {
    return await tC(this, r, u, { callee: n });
  },
  safeParse(n, r) {
    return nC(this, n, r);
  },
  async safeParseAsync(n, r) {
    return aC(this, n, r);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(n) {
    ur(this, "spa", n);
  },
  validate(n, r) {
    return zA(this, n, r);
  },
  validateAsync(n, r) {
    return TA(this, n, r);
  },
  encode: function n(r, u) {
    return rC(this, r, u, { callee: n });
  },
  decode: function n(r, u) {
    return lC(this, r, u, { callee: n });
  },
  encodeAsync: async function n(r, u) {
    return await uC(this, r, u, { callee: n });
  },
  decodeAsync: async function n(r, u) {
    return await iC(this, r, u, { callee: n });
  },
  safeEncode(n, r) {
    return oC(this, n, r);
  },
  safeDecode(n, r) {
    return cC(this, n, r);
  },
  async safeEncodeAsync(n, r) {
    return sC(this, n, r);
  },
  async safeDecodeAsync(n, r) {
    return fC(this, n, r);
  },
  toJSONSchema(n) {
    return RN(this, {})(n);
  },
  get description() {
    return ri.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
}), lb = /* @__PURE__ */ k("_ZodString", (n, r) => {
  wv.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => jN(n, u, o, s);
}, /* @__PURE__ */ T_({
  format: (n) => aa(n).format ?? null,
  minLength: (n) => aa(n).minimum ?? null,
  maxLength: (n) => aa(n).maximum ?? null
}, {
  regex(...n) {
    return this.check(/* @__PURE__ */ vN(...n));
  },
  includes(...n) {
    return this.check(/* @__PURE__ */ yN(...n));
  },
  startsWith(...n) {
    return this.check(/* @__PURE__ */ pN(...n));
  },
  endsWith(...n) {
    return this.check(/* @__PURE__ */ gN(...n));
  },
  min(...n) {
    return this.check(/* @__PURE__ */ vc(...n));
  },
  max(...n) {
    return this.check(/* @__PURE__ */ X_(...n));
  },
  length(...n) {
    return this.check(/* @__PURE__ */ Q_(...n));
  },
  nonempty(...n) {
    return this.check(/* @__PURE__ */ vc(1, ...n));
  },
  lowercase(n) {
    return this.check(/* @__PURE__ */ mN(n));
  },
  uppercase(n) {
    return this.check(/* @__PURE__ */ hN(n));
  },
  trim() {
    return this.check(/* @__PURE__ */ bN());
  },
  normalize(...n) {
    return this.check(/* @__PURE__ */ _N(...n));
  },
  toLowerCase() {
    return this.check(/* @__PURE__ */ SN());
  },
  toUpperCase() {
    return this.check(/* @__PURE__ */ EN());
  },
  slugify() {
    return this.check(/* @__PURE__ */ ON());
  }
})), vC = /* @__PURE__ */ k("ZodString", (n, r) => {
  wv.init(n, r), lb.init(n, r);
}, {
  email(n) {
    return this.check(/* @__PURE__ */ G_(ub, n));
  },
  url(n) {
    return this.check(/* @__PURE__ */ q2(_C, n));
  },
  jwt(n) {
    return this.check(/* @__PURE__ */ aN(jC, n));
  },
  emoji(n) {
    return this.check(/* @__PURE__ */ k2(bC, n));
  },
  guid(n) {
    return this.check(/* @__PURE__ */ Z2(gC, n));
  },
  uuid(n) {
    return this.check(/* @__PURE__ */ B2(Po, n));
  },
  uuidv4(n) {
    return this.check(/* @__PURE__ */ H2(Po, n));
  },
  uuidv6(n) {
    return this.check(/* @__PURE__ */ $2(Po, n));
  },
  uuidv7(n) {
    return this.check(/* @__PURE__ */ L2(Po, n));
  },
  nanoid(n) {
    return this.check(/* @__PURE__ */ Y2(SC, n));
  },
  cuid(n) {
    return this.check(/* @__PURE__ */ G2(EC, n));
  },
  cuid2(n) {
    return this.check(/* @__PURE__ */ X2(OC, n));
  },
  ulid(n) {
    return this.check(/* @__PURE__ */ Q2(zC, n));
  },
  base64(n) {
    return this.check(/* @__PURE__ */ eN(DC, n));
  },
  base64url(n) {
    return this.check(/* @__PURE__ */ tN(xC, n));
  },
  xid(n) {
    return this.check(/* @__PURE__ */ F2(AC, n));
  },
  ksuid(n) {
    return this.check(/* @__PURE__ */ K2(TC, n));
  },
  ipv4(n) {
    return this.check(/* @__PURE__ */ J2(NC, n));
  },
  ipv6(n) {
    return this.check(/* @__PURE__ */ I2(CC, n));
  },
  cidrv4(n) {
    return this.check(/* @__PURE__ */ P2(RC, n));
  },
  cidrv6(n) {
    return this.check(/* @__PURE__ */ W2(wC, n));
  },
  e164(n) {
    return this.check(/* @__PURE__ */ nN(MC, n));
  },
  datetime(n) {
    return this.check(/* @__PURE__ */ rN(mC, n));
  },
  date(n) {
    return this.check(/* @__PURE__ */ lN(hC, n));
  },
  time(n) {
    return this.check(/* @__PURE__ */ uN(yC, n));
  },
  duration(n) {
    return this.check(/* @__PURE__ */ iN(pC, n));
  }
});
function Gd(n) {
  return /* @__PURE__ */ V2(vC, n);
}
var ot = /* @__PURE__ */ k("ZodStringFormat", (n, r) => {
  at.init(n, r), lb.init(n, r);
}), mC = /* @__PURE__ */ k("ZodISODateTime", (n, r) => {
  LT.init(n, r), ot.init(n, r);
}), hC = /* @__PURE__ */ k("ZodISODate", (n, r) => {
  qT.init(n, r), ot.init(n, r);
}), yC = /* @__PURE__ */ k("ZodISOTime", (n, r) => {
  kT.init(n, r), ot.init(n, r);
}), pC = /* @__PURE__ */ k("ZodISODuration", (n, r) => {
  YT.init(n, r), ot.init(n, r);
}), ub = /* @__PURE__ */ k("ZodEmail", (n, r) => {
  NT.init(n, r), ot.init(n, r);
});
function ib(n) {
  return /* @__PURE__ */ G_(ub, n);
}
var gC = /* @__PURE__ */ k("ZodGUID", (n, r) => {
  AT.init(n, r), ot.init(n, r);
}), Po = /* @__PURE__ */ k("ZodUUID", (n, r) => {
  TT.init(n, r), ot.init(n, r);
}), _C = /* @__PURE__ */ k("ZodURL", (n, r) => {
  MT.init(n, r), ot.init(n, r);
}), bC = /* @__PURE__ */ k("ZodEmoji", (n, r) => {
  jT.init(n, r), ot.init(n, r);
}), SC = /* @__PURE__ */ k("ZodNanoID", (n, r) => {
  UT.init(n, r), ot.init(n, r);
}), EC = /* @__PURE__ */ k("ZodCUID", (n, r) => {
  VT.init(n, r), ot.init(n, r);
}), OC = /* @__PURE__ */ k("ZodCUID2", (n, r) => {
  ZT.init(n, r), ot.init(n, r);
}), zC = /* @__PURE__ */ k("ZodULID", (n, r) => {
  BT.init(n, r), ot.init(n, r);
}), AC = /* @__PURE__ */ k("ZodXID", (n, r) => {
  HT.init(n, r), ot.init(n, r);
}), TC = /* @__PURE__ */ k("ZodKSUID", (n, r) => {
  $T.init(n, r), ot.init(n, r);
}), NC = /* @__PURE__ */ k("ZodIPv4", (n, r) => {
  GT.init(n, r), ot.init(n, r);
}), CC = /* @__PURE__ */ k("ZodIPv6", (n, r) => {
  QT.init(n, r), ot.init(n, r);
}), RC = /* @__PURE__ */ k("ZodCIDRv4", (n, r) => {
  FT.init(n, r), ot.init(n, r);
}), wC = /* @__PURE__ */ k("ZodCIDRv6", (n, r) => {
  JT.init(n, r), ot.init(n, r);
}), DC = /* @__PURE__ */ k("ZodBase64", (n, r) => {
  IT.init(n, r), ot.init(n, r);
}), xC = /* @__PURE__ */ k("ZodBase64URL", (n, r) => {
  WT.init(n, r), ot.init(n, r);
}), MC = /* @__PURE__ */ k("ZodE164", (n, r) => {
  e2.init(n, r), ot.init(n, r);
}), jC = /* @__PURE__ */ k("ZodJWT", (n, r) => {
  n2.init(n, r), ot.init(n, r);
}), ob = /* @__PURE__ */ k("ZodNumber", (n, r) => {
  B_.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => UN(n, u, o, s), n.isFinite = !0;
}, /* @__PURE__ */ T_({
  minValue: (n) => {
    const { minimum: r, exclusiveMinimum: u } = aa(n);
    return Math.max(r ?? Number.NEGATIVE_INFINITY, u ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (n) => {
    const { maximum: r, exclusiveMaximum: u } = aa(n);
    return Math.min(r ?? Number.POSITIVE_INFINITY, u ?? Number.POSITIVE_INFINITY);
  },
  isInt: (n) => {
    const { isInt: r, multipleOf: u } = aa(n);
    return !!r || !!u?.some(Number.isSafeInteger);
  },
  format: (n) => aa(n).format ?? null
}, {
  gt(n, r) {
    return this.check(/* @__PURE__ */ Yp(n, r));
  },
  gte(n, r) {
    return this.check(/* @__PURE__ */ Ed(n, r));
  },
  min(n, r) {
    return this.check(/* @__PURE__ */ Ed(n, r));
  },
  lt(n, r) {
    return this.check(/* @__PURE__ */ kp(n, r));
  },
  lte(n, r) {
    return this.check(/* @__PURE__ */ Sd(n, r));
  },
  max(n, r) {
    return this.check(/* @__PURE__ */ Sd(n, r));
  },
  int(n) {
    return this.check(eg(n));
  },
  safe(n) {
    return this.check(eg(n));
  },
  positive(n) {
    return this.check(/* @__PURE__ */ Yp(0, n));
  },
  nonnegative(n) {
    return this.check(/* @__PURE__ */ Ed(0, n));
  },
  negative(n) {
    return this.check(/* @__PURE__ */ kp(0, n));
  },
  nonpositive(n) {
    return this.check(/* @__PURE__ */ Sd(0, n));
  },
  multipleOf(n, r) {
    return this.check(/* @__PURE__ */ Gp(n, r));
  },
  step(n, r) {
    return this.check(/* @__PURE__ */ Gp(n, r));
  },
  finite() {
    return this;
  }
}));
function cb(n) {
  return /* @__PURE__ */ oN(ob, n);
}
var UC = /* @__PURE__ */ k("ZodNumberFormat", (n, r) => {
  a2.init(n, r), ob.init(n, r);
});
function eg(n) {
  return /* @__PURE__ */ cN(UC, n);
}
var VC = /* @__PURE__ */ k("ZodBoolean", (n, r) => {
  r2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => VN(n, u, o, s);
});
function ZC(n) {
  return /* @__PURE__ */ sN(VC, n);
}
var BC = /* @__PURE__ */ k("ZodUnknown", (n, r) => {
  l2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => BN(n, u, o, s);
});
function tg() {
  return /* @__PURE__ */ fN(BC);
}
var HC = /* @__PURE__ */ k("ZodNever", (n, r) => {
  u2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => ZN(n, u, o, s);
});
function $C(n) {
  return /* @__PURE__ */ dN(HC, n);
}
var LC = /* @__PURE__ */ k("ZodArray", (n, r) => {
  Mv(), c2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => qN(n, u, o, s), n.element = r.element;
}, {
  min(n, r) {
    return this.check(/* @__PURE__ */ vc(n, r));
  },
  nonempty(n) {
    return this.check(/* @__PURE__ */ vc(1, n));
  },
  max(n, r) {
    return this.check(/* @__PURE__ */ X_(n, r));
  },
  length(n, r) {
    return this.check(/* @__PURE__ */ Q_(n, r));
  },
  unwrap() {
    return this.element;
  }
});
function sb(n, r) {
  return /* @__PURE__ */ zN(LC, n, r);
}
var qC = /* @__PURE__ */ k("ZodObject", (n, r) => {
  Mv(), d2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => kN(n, u, o, s), sA(n, "shape", (u) => u._zod.def.shape, !1);
}, {
  keyof() {
    return QC(Object.keys(this._zod.def.shape));
  },
  catchall(n) {
    return this.clone(pn(this._zod.def, { catchall: n }));
  },
  passthrough() {
    return this.clone(pn(this._zod.def, { catchall: tg() }));
  },
  loose() {
    return this.clone(pn(this._zod.def, { catchall: tg() }));
  },
  strict() {
    return this.clone(pn(this._zod.def, { catchall: $C() }));
  },
  strip() {
    return this.clone(pn(this._zod.def, { catchall: void 0 }));
  },
  extend(n) {
    return Wz(this, n);
  },
  safeExtend(n) {
    return eA(this, n);
  },
  merge(n) {
    return tA(this, n);
  },
  pick(n) {
    return Iz(this, n);
  },
  omit(n) {
    return Pz(this, n);
  },
  partial(...n) {
    return Ap(fb, this, n[0]);
  },
  exactPartial(...n) {
    return Ap(db, this, n[0], "exactPartial");
  },
  required(...n) {
    return nA(vb, this, n[0]);
  }
});
function Xd(n, r) {
  const u = {
    type: "object",
    shape: n ?? {},
    ..._e(r)
  };
  return new qC(u);
}
var kC = /* @__PURE__ */ k("ZodUnion", (n, r) => {
  v2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => YN(n, u, o, s), n.options = r.options;
});
function YC(n, r) {
  return new kC({
    type: "union",
    options: n,
    ..._e(r)
  });
}
var GC = /* @__PURE__ */ k("ZodIntersection", (n, r) => {
  m2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => GN(n, u, o, s);
});
function XC(n, r) {
  return new GC({
    type: "intersection",
    left: n,
    right: r
  });
}
var Qd = /* @__PURE__ */ k("ZodEnum", (n, r) => {
  h2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (o, s, f) => HN(n, o, s, f), n.enum = r.entries, n.options = [...n._zod.values];
  const u = new Set(Object.keys(r.entries));
  n.extract = (o, s) => {
    const f = {};
    for (const d of o) if (u.has(d)) f[d] = r.entries[d];
    else throw new Error(`Key ${d} not found in enum`);
    return new Qd({
      ...r,
      checks: [],
      ..._e(s),
      entries: f
    });
  }, n.exclude = (o, s) => {
    const f = { ...r.entries };
    for (const d of o) if (u.has(d)) delete f[d];
    else throw new Error(`Key ${d} not found in enum`);
    return new Qd({
      ...r,
      checks: [],
      ..._e(s),
      entries: f
    });
  };
});
function QC(n, r) {
  const u = Array.isArray(n) ? Object.fromEntries(n.map((o) => [o, o])) : n;
  return new Qd({
    type: "enum",
    entries: u,
    ..._e(r)
  });
}
var FC = /* @__PURE__ */ k("ZodTransform", (n, r) => {
  Mv(), y2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => LN(n, u, o, s), n._zod.parse = (u, o) => {
    if (o.direction === "backward") throw new N_(n.constructor.name);
    u.addIssue = (f) => {
      if (typeof f == "string") u.issues.push(mi(f, u.value, r));
      else {
        const d = f;
        d.fatal && (d.continue = !1), d.code ?? (d.code = "custom"), "input" in d || (d.input = u.value), d.inst ?? (d.inst = n), u.issues.push(mi(d));
      }
    };
    const s = r.transform(u.value, u);
    return s instanceof Promise ? s.then((f) => (u.value = f, u)) : (u.value = s, u);
  };
});
function KC(n) {
  return new FC({
    type: "transform",
    transform: n
  });
}
var fb = /* @__PURE__ */ k("ZodOptional", (n, r) => {
  L_.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => rb(n, u, o, s), n.unwrap = () => n._zod.def.innerType;
});
function ng(n) {
  return new fb({
    type: "optional",
    innerType: n
  });
}
var db = /* @__PURE__ */ k("ZodExactOptional", (n, r) => {
  p2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => rb(n, u, o, s), n.unwrap = () => n._zod.def.innerType;
});
function JC(n) {
  return new db({
    type: "optional",
    innerType: n
  });
}
var IC = /* @__PURE__ */ k("ZodNullable", (n, r) => {
  g2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => XN(n, u, o, s), n.unwrap = () => n._zod.def.innerType;
});
function ag(n) {
  return new IC({
    type: "nullable",
    innerType: n
  });
}
var PC = /* @__PURE__ */ k("ZodDefault", (n, r) => {
  _2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => FN(n, u, o, s), n.unwrap = () => n._zod.def.innerType, n.removeDefault = n.unwrap;
});
function WC(n, r) {
  return new PC({
    type: "default",
    innerType: n,
    get defaultValue() {
      return typeof r == "function" ? r() : b_(r);
    }
  });
}
var e3 = /* @__PURE__ */ k("ZodPrefault", (n, r) => {
  b2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => KN(n, u, o, s), n.unwrap = () => n._zod.def.innerType;
});
function t3(n, r) {
  return new e3({
    type: "prefault",
    innerType: n,
    get defaultValue() {
      return typeof r == "function" ? r() : b_(r);
    }
  });
}
var vb = /* @__PURE__ */ k("ZodNonOptional", (n, r) => {
  S2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => QN(n, u, o, s), n.unwrap = () => n._zod.def.innerType;
});
function n3(n, r) {
  return new vb({
    type: "nonoptional",
    innerType: n,
    ..._e(r)
  });
}
var a3 = /* @__PURE__ */ k("ZodCatch", (n, r) => {
  E2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => JN(n, u, o, s), n.unwrap = () => n._zod.def.innerType, n.removeCatch = n.unwrap;
});
function r3(n, r) {
  return new a3({
    type: "catch",
    innerType: n,
    catchValue: typeof r == "function" ? r : dA(r)
  });
}
var l3 = /* @__PURE__ */ k("ZodPipe", (n, r) => {
  O2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => IN(n, u, o, s), n.in = r.in, n.out = r.out;
});
function rg(n, r) {
  return new l3({
    type: "pipe",
    in: n,
    out: r
  });
}
var u3 = /* @__PURE__ */ k("ZodReadonly", (n, r) => {
  z2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => PN(n, u, o, s), n.unwrap = () => n._zod.def.innerType;
});
function i3(n) {
  return new u3({
    type: "readonly",
    innerType: n
  });
}
var o3 = /* @__PURE__ */ k("ZodCustom", (n, r) => {
  A2.init(n, r), yt.init(n, r), n._zod.processJSONSchema = (u, o, s) => $N(n, u, o, s);
});
function c3(n, r = {}) {
  return /* @__PURE__ */ AN(o3, n, r);
}
function s3(n, r) {
  return /* @__PURE__ */ TN(n, r);
}
var f3 = Xd({
  name: Gd().min(1, "Name is required"),
  email: ib("Invalid email address"),
  age: cb().min(1, "Age must be a positive number")
}), d3 = Xd({
  name: Gd().min(1, "Name is required"),
  email: ib("Invalid email address"),
  hasAge: ZC().default(!1).optional(),
  age: cb().min(1, "Age must be a positive number").optional(),
  phone: sb(Xd({ number: Gd().min(1, "Phone number is required") }).transform((n) => Number(n.number)))
}).superRefine((n, r) => {
  n.hasAge && n.age === void 0 && r.addIssue({
    code: "custom",
    path: ["age"],
    message: "Age is required"
  });
}), mb = () => {
  const { register: n, handleSubmit: r, formState: { errors: u, isSubmitting: o }, reset: s, control: f, getValues: d, clearErrors: m, setError: h, setValue: p, resetField: b, trigger: S } = m_({
    resolver: h_(d3),
    defaultValues: {
      name: "",
      email: "",
      age: 0,
      hasAge: !1,
      phone: [{ number: "" }]
    },
    progressive: !0,
    criteriaMode: "firstError",
    reValidateMode: "onChange",
    mode: "onSubmit",
    shouldUnregister: !1
  }), { touchedFields: _ } = r_({ control: f });
  return {
    register: n,
    handleSubmit: r,
    errors: u,
    isSubmitting: o,
    onSubmit: async (j) => {
      if (console.log("Touched fields:", _), console.log("Form submitted with data:", j), d("phone").map((B) => B.number).length > 2) {
        alert("You can only add up to 2 phone numbers");
        return;
      }
      s(), setTimeout(() => {
        h("root", {
          type: "server",
          message: "Server error: Could not save the profile. Try again."
        });
      }, 1e3), setTimeout(() => {
        m();
      }, 2e3);
    },
    control: f,
    clearErrors: m,
    setValue: p,
    resetField: b,
    trigger: S,
    reset: s
  };
}, v3 = () => {
  const { register: n, handleSubmit: r, errors: u, isSubmitting: o, onSubmit: s, control: f, clearErrors: d, setValue: m } = mb(), h = ui({
    control: f,
    name: "age"
  }), p = ui({
    control: f,
    name: "phone"
  }), { fields: b, append: S, remove: _ } = i_({
    control: f,
    name: "phone"
  }), N = ui({
    control: f,
    name: "hasAge"
  });
  return (0, E.useEffect)(() => {
    N ? m("age", 10, {
      shouldDirty: !0,
      shouldValidate: !0
    }) : h !== void 0 && m("age", 0, {
      shouldDirty: !0,
      shouldValidate: !0
    });
  }, [
    N,
    m,
    h
  ]), /* @__PURE__ */ (0, q.jsx)(qr, {
    p: "2",
    mb: "3",
    children: /* @__PURE__ */ (0, q.jsxs)(_i, {
      size: "1",
      children: [
        /* @__PURE__ */ (0, q.jsx)(gi, {
          size: "6",
          as: "h2",
          children: "Profile Form"
        }),
        u.root && u.root.type === "server" && /* @__PURE__ */ (0, q.jsx)(Fl, {
          role: "alert",
          color: "red",
          children: u.root.message
        }),
        /* @__PURE__ */ (0, q.jsxs)("form", {
          onSubmit: r(s),
          noValidate: !0,
          children: [/* @__PURE__ */ (0, q.jsxs)(Yr, {
            direction: "column",
            gap: "3",
            m: "3",
            children: [
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(wn, {
                type: "text",
                radius: "large",
                placeholder: "Name",
                "aria-invalid": !!u.name,
                ...n("name"),
                required: !0
              }) }),
              /* @__PURE__ */ (0, q.jsxs)("div", { children: [/* @__PURE__ */ (0, q.jsx)(wn, {
                type: "email",
                radius: "large",
                placeholder: "Email",
                "aria-invalid": !!u.email,
                ...n("email"),
                required: !0
              }), u.email && /* @__PURE__ */ (0, q.jsxs)("p", {
                style: {
                  display: "flex",
                  flexDirection: "row",
                  gap: "5px"
                },
                children: [/* @__PURE__ */ (0, q.jsx)("span", { children: u.email && /* @__PURE__ */ (0, q.jsx)(Fl, {
                  color: "red",
                  children: u.email.message
                }) }), /* @__PURE__ */ (0, q.jsx)("span", {
                  onClick: () => d("age"),
                  children: "Click to Clear"
                })]
              })] }),
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(di, {
                control: f,
                name: "hasAge",
                render: ({ field: j }) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(dv, {
                  title: "Toggle Age",
                  checked: j.value ?? !1,
                  onCheckedChange: (B) => j.onChange(B === !0),
                  onBlur: j.onBlur,
                  ref: j.ref
                }), /* @__PURE__ */ (0, q.jsx)("span", { children: "Toggle Age" })] })
              }) }),
              N && /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(wn, {
                type: "number",
                radius: "large",
                placeholder: "Age",
                "aria-invalid": !!u.age,
                ...n("age", { valueAsNumber: !0 }),
                required: !0
              }) }),
              b.map((j, B) => /* @__PURE__ */ (0, q.jsxs)(qr, {
                as: "div",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  width: "100%"
                },
                flexGrow: "1",
                children: [/* @__PURE__ */ (0, q.jsx)(wn, {
                  style: { width: "100%" },
                  type: "text",
                  radius: "large",
                  placeholder: "Phone",
                  "aria-invalid": !!u.phone?.[B]?.number,
                  ...n(`phone.${B}.number`),
                  required: !0
                }), /* @__PURE__ */ (0, q.jsx)(lr, {
                  type: "button",
                  onClick: () => _(B),
                  children: "Remove"
                })]
              }, j.id)),
              /* @__PURE__ */ (0, q.jsx)(lr, {
                type: "button",
                onClick: () => S({ number: "" }),
                children: "Add Phone"
              })
            ]
          }), /* @__PURE__ */ (0, q.jsxs)(lr, {
            type: "submit",
            disabled: o,
            children: [o && /* @__PURE__ */ (0, q.jsx)(bc, {}), o ? "Saving..." : "Save profile"]
          })]
        }),
        /* @__PURE__ */ (0, q.jsxs)(qr, {
          m: "2",
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "4px"
          },
          children: [/* @__PURE__ */ (0, q.jsxs)(Fl, { children: ["Current age: ", Number.isNaN(h) ? "" : h ?? ""] }), /* @__PURE__ */ (0, q.jsxs)(Fl, { children: ["Total phone numbers : ", p.length] })]
        })
      ]
    })
  });
}, m3 = () => {
  const { control: n } = Vz();
  return /* @__PURE__ */ (0, q.jsx)(q.Fragment, { children: /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(di, {
    name: "email",
    control: n,
    render: ({ field: r, fieldState: u }) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(wn, {
      type: "email",
      radius: "large",
      placeholder: "Email",
      "aria-invalid": u.invalid,
      "aria-describedby": u.error ? "email-error" : void 0,
      value: r.value,
      onChange: r.onChange,
      ref: r.ref,
      onBlur: r.onBlur,
      required: !0
    }), u.error && /* @__PURE__ */ (0, q.jsx)("p", {
      id: "email-error",
      role: "alert",
      children: u.error.message
    })] })
  }) }) });
}, h3 = () => {
  const n = m_({
    resolver: h_(f3),
    defaultValues: {
      name: "",
      email: "",
      age: 0
    }
  }), { handleSubmit: r, reset: u, control: o, formState: { isSubmitting: s } } = n, f = async (d) => {
    console.log("Form submitted with data:", d), u();
  };
  return /* @__PURE__ */ (0, q.jsx)(qr, {
    p: "2",
    mb: "3",
    children: /* @__PURE__ */ (0, q.jsxs)(_i, {
      size: "1",
      children: [/* @__PURE__ */ (0, q.jsx)(gi, {
        size: "6",
        as: "h2",
        children: "Controlled Form"
      }), /* @__PURE__ */ (0, q.jsx)(Zz, {
        ...n,
        children: /* @__PURE__ */ (0, q.jsxs)("form", {
          onSubmit: r(f),
          noValidate: !0,
          children: [/* @__PURE__ */ (0, q.jsxs)(Yr, {
            direction: "column",
            gap: "3",
            m: "3",
            children: [
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(di, {
                name: "name",
                control: o,
                render: ({ field: d, fieldState: m }) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(wn, {
                  type: "text",
                  radius: "large",
                  placeholder: "Name",
                  "aria-invalid": m.invalid,
                  "aria-describedby": m.error ? "name-error" : void 0,
                  value: d.value,
                  onChange: d.onChange,
                  ref: d.ref,
                  onBlur: d.onBlur,
                  required: !0
                }), m.error && /* @__PURE__ */ (0, q.jsx)("p", {
                  id: "name-error",
                  role: "alert",
                  children: m.error.message
                })] })
              }) }),
              /* @__PURE__ */ (0, q.jsx)(m3, {}),
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(di, {
                name: "age",
                control: o,
                render: ({ field: d, fieldState: m }) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(wn, {
                  type: "number",
                  radius: "large",
                  placeholder: "Age",
                  "aria-invalid": m.invalid,
                  "aria-describedby": m.error ? "age-error" : void 0,
                  value: Number.isNaN(d.value) ? "" : d.value,
                  onChange: (h) => d.onChange(h.currentTarget.valueAsNumber),
                  ref: d.ref,
                  onBlur: d.onBlur,
                  required: !0
                }), m.error && /* @__PURE__ */ (0, q.jsx)("p", {
                  id: "age-error",
                  role: "alert",
                  children: m.error.message
                })] })
              }) })
            ]
          }), /* @__PURE__ */ (0, q.jsxs)(lr, {
            type: "submit",
            disabled: s,
            children: [s && /* @__PURE__ */ (0, q.jsx)(bc, {}), s ? "Saving..." : "Save profile"]
          })]
        })
      })]
    })
  });
}, y3 = ({ children: n, props: r }) => /* @__PURE__ */ (0, q.jsx)(lr, {
  ...r,
  children: n
}), p3 = "profileData", g3 = () => {
  const [n, r] = (0, E.useState)(0), { register: u, control: o, trigger: s, handleSubmit: f, errors: d } = mb(), m = ui({ control: o }), { fields: h, append: p, remove: b } = i_({
    control: o,
    name: "phone"
  }), S = async () => {
    await s(["name", "email"]) && r((N) => N + 1);
  }, _ = (N) => {
    console.log(N), sessionStorage.setItem(p3, JSON.stringify(N));
  };
  return /* @__PURE__ */ (0, q.jsx)(qr, {
    p: "2",
    mb: "3",
    children: /* @__PURE__ */ (0, q.jsxs)(_i, {
      size: "1",
      children: [/* @__PURE__ */ (0, q.jsx)(gi, {
        size: "6",
        as: "h2",
        children: "Profile Wizard Component"
      }), /* @__PURE__ */ (0, q.jsx)("form", {
        onSubmit: f(_),
        children: /* @__PURE__ */ (0, q.jsxs)(Yr, {
          direction: "column",
          gap: "3",
          m: "3",
          children: [
            n === 0 && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(wn, {
                type: "text",
                radius: "large",
                placeholder: "Name",
                "aria-invalid": !!d.name,
                ...u("name"),
                required: !0
              }) }),
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(wn, {
                type: "email",
                radius: "large",
                placeholder: "Email",
                "aria-invalid": !!d.email,
                ...u("email"),
                required: !0
              }) }),
              /* @__PURE__ */ (0, q.jsx)(y3, {
                props: {
                  type: "button",
                  onClick: S
                },
                children: "Next"
              })
            ] }),
            n === 1 && /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
              /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(di, {
                control: o,
                name: "hasAge",
                render: ({ field: N }) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(dv, {
                  title: "Toggle Age",
                  checked: N.value ?? !1,
                  onCheckedChange: (j) => N.onChange(j === !0),
                  onBlur: N.onBlur,
                  ref: N.ref
                }), /* @__PURE__ */ (0, q.jsx)("span", { children: "Toggle Age" })] })
              }) }),
              m.hasAge && /* @__PURE__ */ (0, q.jsx)("div", { children: /* @__PURE__ */ (0, q.jsx)(wn, {
                type: "number",
                radius: "large",
                placeholder: "Age",
                "aria-invalid": !!d.age,
                ...u("age", { valueAsNumber: !0 }),
                required: !0
              }) }),
              h.map((N, j) => /* @__PURE__ */ (0, q.jsxs)(qr, {
                as: "div",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  width: "100%"
                },
                flexGrow: "1",
                children: [/* @__PURE__ */ (0, q.jsx)(wn, {
                  style: { width: "100%" },
                  type: "text",
                  radius: "large",
                  placeholder: "Phone",
                  "aria-invalid": !!d.phone?.[j]?.number,
                  ...u(`phone.${j}.number`),
                  required: !0
                }), /* @__PURE__ */ (0, q.jsx)(lr, {
                  type: "button",
                  onClick: () => b(j),
                  children: "Remove"
                })]
              }, N.id)),
              /* @__PURE__ */ (0, q.jsx)(lr, {
                type: "button",
                onClick: () => p({ number: "" }),
                children: "Add Phone"
              }),
              /* @__PURE__ */ (0, q.jsx)("button", {
                type: "button",
                onClick: () => r(0),
                children: "Back"
              })
            ] }),
            n === 1 && /* @__PURE__ */ (0, q.jsx)("button", {
              type: "submit",
              children: "Save Profile"
            })
          ]
        })
      })]
    })
  });
}, _3 = {
  getSnapshot: () => "dark",
  subscribe: () => () => {
  }
};
function b3({ navigate: n, theme: r = _3 }) {
  const u = (0, E.useSyncExternalStore)(r.subscribe, r.getSnapshot);
  return /* @__PURE__ */ (0, q.jsx)(Qg, {
    appearance: u,
    accentColor: "teal",
    children: /* @__PURE__ */ (0, q.jsxs)(_i, {
      p: "4",
      m: "4",
      children: [
        /* @__PURE__ */ (0, q.jsx)(gi, {
          size: "2",
          children: "Profile Page"
        }),
        /* @__PURE__ */ (0, q.jsx)("p", { children: "This is the profile page content." }),
        /* @__PURE__ */ (0, q.jsx)(v3, {}),
        /* @__PURE__ */ (0, q.jsx)(h3, {}),
        /* @__PURE__ */ (0, q.jsx)(g3, {}),
        /* @__PURE__ */ (0, q.jsx)(e_, {
          m: "4",
          href: "/",
          onClick: (o) => {
            o.button !== 0 || o.metaKey || o.ctrlKey || o.shiftKey || o.altKey || (o.preventDefault(), n?.("/"));
          },
          children: "Back to Home"
        })
      ]
    })
  });
}
var hb = KS({
  React: E.default,
  ReactDOMClient: uE.default,
  rootComponent: b3,
  renderType: "createRoot",
  errorBoundary(n) {
    return console.error("Profile failed to render:", n), /* @__PURE__ */ (0, q.jsx)("p", { children: "Unable to display Profile." });
  }
});
hb.bootstrap = async (...n) => {
  console.log("Profile app is bootstrapping, args:", n);
};
var { bootstrap: M3, mount: j3, unmount: U3 } = hb;
export {
  M3 as bootstrap,
  j3 as mount,
  U3 as unmount
};

//# sourceMappingURL=profile.js.map