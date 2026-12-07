var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop2 in b || (b = {}))
    if (__hasOwnProp.call(b, prop2))
      __defNormalProp(a, prop2, b[prop2]);
  if (__getOwnPropSymbols)
    for (var prop2 of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop2))
        __defNormalProp(a, prop2, b[prop2]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
import { watch, reactive, defineComponent, openBlock, createElementBlock, createElementVNode, getCurrentInstance, ref, onBeforeMount, onMounted, nextTick, toRefs, resolveComponent, resolveDirective, withDirectives, toDisplayString, createVNode, withModifiers, withCtx, createTextVNode, vShow, createBlock, normalizeClass, Fragment, renderList, createCommentVNode, pushScopeId, popScopeId, computed, normalizeStyle } from "../../../commons/js/vue/vue@3.2.23/vue.esm-browser.js";
function getDevtoolsGlobalHook() {
  return getTarget().__VUE_DEVTOOLS_GLOBAL_HOOK__;
}
function getTarget() {
  return typeof navigator !== "undefined" && typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {};
}
const isProxyAvailable = typeof Proxy === "function";
const HOOK_SETUP = "devtools-plugin:setup";
const HOOK_PLUGIN_SETTINGS_SET = "plugin:settings:set";
class ApiProxy {
  constructor(plugin, hook) {
    this.target = null;
    this.targetQueue = [];
    this.onQueue = [];
    this.plugin = plugin;
    this.hook = hook;
    const defaultSettings = {};
    if (plugin.settings) {
      for (const id in plugin.settings) {
        const item = plugin.settings[id];
        defaultSettings[id] = item.defaultValue;
      }
    }
    const localSettingsSaveId = `__vue-devtools-plugin-settings__${plugin.id}`;
    let currentSettings = __spreadValues({}, defaultSettings);
    try {
      const raw = localStorage.getItem(localSettingsSaveId);
      const data = JSON.parse(raw);
      Object.assign(currentSettings, data);
    } catch (e) {
    }
    this.fallbacks = {
      getSettings() {
        return currentSettings;
      },
      setSettings(value) {
        try {
          localStorage.setItem(localSettingsSaveId, JSON.stringify(value));
        } catch (e) {
        }
        currentSettings = value;
      }
    };
    hook.on(HOOK_PLUGIN_SETTINGS_SET, (pluginId, value) => {
      if (pluginId === this.plugin.id) {
        this.fallbacks.setSettings(value);
      }
    });
    this.proxiedOn = new Proxy({}, {
      get: (_target, prop2) => {
        if (this.target) {
          return this.target.on[prop2];
        } else {
          return (...args) => {
            this.onQueue.push({
              method: prop2,
              args
            });
          };
        }
      }
    });
    this.proxiedTarget = new Proxy({}, {
      get: (_target, prop2) => {
        if (this.target) {
          return this.target[prop2];
        } else if (prop2 === "on") {
          return this.proxiedOn;
        } else if (Object.keys(this.fallbacks).includes(prop2)) {
          return (...args) => {
            this.targetQueue.push({
              method: prop2,
              args,
              resolve: () => {
              }
            });
            return this.fallbacks[prop2](...args);
          };
        } else {
          return (...args) => {
            return new Promise((resolve) => {
              this.targetQueue.push({
                method: prop2,
                args,
                resolve
              });
            });
          };
        }
      }
    });
  }
  async setRealTarget(target) {
    this.target = target;
    for (const item of this.onQueue) {
      this.target.on[item.method](...item.args);
    }
    for (const item of this.targetQueue) {
      item.resolve(await this.target[item.method](...item.args));
    }
  }
}
function setupDevtoolsPlugin(pluginDescriptor, setupFn) {
  const target = getTarget();
  const hook = getDevtoolsGlobalHook();
  const enableProxy = isProxyAvailable && pluginDescriptor.enableEarlyProxy;
  if (hook && (target.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__ || !enableProxy)) {
    hook.emit(HOOK_SETUP, pluginDescriptor, setupFn);
  } else {
    const proxy = enableProxy ? new ApiProxy(pluginDescriptor, hook) : null;
    const list = target.__VUE_DEVTOOLS_PLUGINS__ = target.__VUE_DEVTOOLS_PLUGINS__ || [];
    list.push({
      pluginDescriptor,
      setupFn,
      proxy
    });
    if (proxy)
      setupFn(proxy.proxiedTarget);
  }
}
/*!
 * vuex v4.0.2
 * (c) 2021 Evan You
 * @license MIT
 */
var storeKey = "store";
function forEachValue(obj, fn) {
  Object.keys(obj).forEach(function(key) {
    return fn(obj[key], key);
  });
}
function isObject$1(obj) {
  return obj !== null && typeof obj === "object";
}
function isPromise(val) {
  return val && typeof val.then === "function";
}
function partial(fn, arg) {
  return function() {
    return fn(arg);
  };
}
function genericSubscribe(fn, subs, options) {
  if (subs.indexOf(fn) < 0) {
    options && options.prepend ? subs.unshift(fn) : subs.push(fn);
  }
  return function() {
    var i = subs.indexOf(fn);
    if (i > -1) {
      subs.splice(i, 1);
    }
  };
}
function resetStore(store2, hot) {
  store2._actions = /* @__PURE__ */ Object.create(null);
  store2._mutations = /* @__PURE__ */ Object.create(null);
  store2._wrappedGetters = /* @__PURE__ */ Object.create(null);
  store2._modulesNamespaceMap = /* @__PURE__ */ Object.create(null);
  var state = store2.state;
  installModule(store2, state, [], store2._modules.root, true);
  resetStoreState(store2, state, hot);
}
function resetStoreState(store2, state, hot) {
  var oldState = store2._state;
  store2.getters = {};
  store2._makeLocalGettersCache = /* @__PURE__ */ Object.create(null);
  var wrappedGetters = store2._wrappedGetters;
  var computedObj = {};
  forEachValue(wrappedGetters, function(fn, key) {
    computedObj[key] = partial(fn, store2);
    Object.defineProperty(store2.getters, key, {
      get: function() {
        return computedObj[key]();
      },
      enumerable: true
    });
  });
  store2._state = reactive({
    data: state
  });
  if (store2.strict) {
    enableStrictMode(store2);
  }
  if (oldState) {
    if (hot) {
      store2._withCommit(function() {
        oldState.data = null;
      });
    }
  }
}
function installModule(store2, rootState, path, module, hot) {
  var isRoot = !path.length;
  var namespace = store2._modules.getNamespace(path);
  if (module.namespaced) {
    if (store2._modulesNamespaceMap[namespace] && false) {
      console.error("[vuex] duplicate namespace " + namespace + " for the namespaced module " + path.join("/"));
    }
    store2._modulesNamespaceMap[namespace] = module;
  }
  if (!isRoot && !hot) {
    var parentState = getNestedState(rootState, path.slice(0, -1));
    var moduleName = path[path.length - 1];
    store2._withCommit(function() {
      parentState[moduleName] = module.state;
    });
  }
  var local = module.context = makeLocalContext(store2, namespace, path);
  module.forEachMutation(function(mutation, key) {
    var namespacedType = namespace + key;
    registerMutation(store2, namespacedType, mutation, local);
  });
  module.forEachAction(function(action, key) {
    var type = action.root ? key : namespace + key;
    var handler = action.handler || action;
    registerAction(store2, type, handler, local);
  });
  module.forEachGetter(function(getter, key) {
    var namespacedType = namespace + key;
    registerGetter(store2, namespacedType, getter, local);
  });
  module.forEachChild(function(child, key) {
    installModule(store2, rootState, path.concat(key), child, hot);
  });
}
function makeLocalContext(store2, namespace, path) {
  var noNamespace = namespace === "";
  var local = {
    dispatch: noNamespace ? store2.dispatch : function(_type, _payload, _options) {
      var args = unifyObjectStyle(_type, _payload, _options);
      var payload = args.payload;
      var options = args.options;
      var type = args.type;
      if (!options || !options.root) {
        type = namespace + type;
      }
      return store2.dispatch(type, payload);
    },
    commit: noNamespace ? store2.commit : function(_type, _payload, _options) {
      var args = unifyObjectStyle(_type, _payload, _options);
      var payload = args.payload;
      var options = args.options;
      var type = args.type;
      if (!options || !options.root) {
        type = namespace + type;
      }
      store2.commit(type, payload, options);
    }
  };
  Object.defineProperties(local, {
    getters: {
      get: noNamespace ? function() {
        return store2.getters;
      } : function() {
        return makeLocalGetters(store2, namespace);
      }
    },
    state: {
      get: function() {
        return getNestedState(store2.state, path);
      }
    }
  });
  return local;
}
function makeLocalGetters(store2, namespace) {
  if (!store2._makeLocalGettersCache[namespace]) {
    var gettersProxy = {};
    var splitPos = namespace.length;
    Object.keys(store2.getters).forEach(function(type) {
      if (type.slice(0, splitPos) !== namespace) {
        return;
      }
      var localType = type.slice(splitPos);
      Object.defineProperty(gettersProxy, localType, {
        get: function() {
          return store2.getters[type];
        },
        enumerable: true
      });
    });
    store2._makeLocalGettersCache[namespace] = gettersProxy;
  }
  return store2._makeLocalGettersCache[namespace];
}
function registerMutation(store2, type, handler, local) {
  var entry = store2._mutations[type] || (store2._mutations[type] = []);
  entry.push(function wrappedMutationHandler(payload) {
    handler.call(store2, local.state, payload);
  });
}
function registerAction(store2, type, handler, local) {
  var entry = store2._actions[type] || (store2._actions[type] = []);
  entry.push(function wrappedActionHandler(payload) {
    var res = handler.call(store2, {
      dispatch: local.dispatch,
      commit: local.commit,
      getters: local.getters,
      state: local.state,
      rootGetters: store2.getters,
      rootState: store2.state
    }, payload);
    if (!isPromise(res)) {
      res = Promise.resolve(res);
    }
    if (store2._devtoolHook) {
      return res.catch(function(err) {
        store2._devtoolHook.emit("vuex:error", err);
        throw err;
      });
    } else {
      return res;
    }
  });
}
function registerGetter(store2, type, rawGetter, local) {
  if (store2._wrappedGetters[type]) {
    return;
  }
  store2._wrappedGetters[type] = function wrappedGetter(store3) {
    return rawGetter(local.state, local.getters, store3.state, store3.getters);
  };
}
function enableStrictMode(store2) {
  watch(function() {
    return store2._state.data;
  }, function() {
  }, { deep: true, flush: "sync" });
}
function getNestedState(state, path) {
  return path.reduce(function(state2, key) {
    return state2[key];
  }, state);
}
function unifyObjectStyle(type, payload, options) {
  if (isObject$1(type) && type.type) {
    options = payload;
    payload = type;
    type = type.type;
  }
  return { type, payload, options };
}
var LABEL_VUEX_BINDINGS = "vuex bindings";
var MUTATIONS_LAYER_ID = "vuex:mutations";
var ACTIONS_LAYER_ID = "vuex:actions";
var INSPECTOR_ID = "vuex";
var actionId = 0;
function addDevtools(app, store2) {
  setupDevtoolsPlugin({
    id: "org.vuejs.vuex",
    app,
    label: "Vuex",
    homepage: "https://next.vuex.vuejs.org/",
    logo: "https://vuejs.org/images/icons/favicon-96x96.png",
    packageName: "vuex",
    componentStateTypes: [LABEL_VUEX_BINDINGS]
  }, function(api) {
    api.addTimelineLayer({
      id: MUTATIONS_LAYER_ID,
      label: "Vuex Mutations",
      color: COLOR_LIME_500
    });
    api.addTimelineLayer({
      id: ACTIONS_LAYER_ID,
      label: "Vuex Actions",
      color: COLOR_LIME_500
    });
    api.addInspector({
      id: INSPECTOR_ID,
      label: "Vuex",
      icon: "storage",
      treeFilterPlaceholder: "Filter stores..."
    });
    api.on.getInspectorTree(function(payload) {
      if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
        if (payload.filter) {
          var nodes = [];
          flattenStoreForInspectorTree(nodes, store2._modules.root, payload.filter, "");
          payload.rootNodes = nodes;
        } else {
          payload.rootNodes = [
            formatStoreForInspectorTree(store2._modules.root, "")
          ];
        }
      }
    });
    api.on.getInspectorState(function(payload) {
      if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
        var modulePath = payload.nodeId;
        makeLocalGetters(store2, modulePath);
        payload.state = formatStoreForInspectorState(getStoreModule(store2._modules, modulePath), modulePath === "root" ? store2.getters : store2._makeLocalGettersCache, modulePath);
      }
    });
    api.on.editInspectorState(function(payload) {
      if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
        var modulePath = payload.nodeId;
        var path = payload.path;
        if (modulePath !== "root") {
          path = modulePath.split("/").filter(Boolean).concat(path);
        }
        store2._withCommit(function() {
          payload.set(store2._state.data, path, payload.state.value);
        });
      }
    });
    store2.subscribe(function(mutation, state) {
      var data = {};
      if (mutation.payload) {
        data.payload = mutation.payload;
      }
      data.state = state;
      api.notifyComponentUpdate();
      api.sendInspectorTree(INSPECTOR_ID);
      api.sendInspectorState(INSPECTOR_ID);
      api.addTimelineEvent({
        layerId: MUTATIONS_LAYER_ID,
        event: {
          time: Date.now(),
          title: mutation.type,
          data
        }
      });
    });
    store2.subscribeAction({
      before: function(action, state) {
        var data = {};
        if (action.payload) {
          data.payload = action.payload;
        }
        action._id = actionId++;
        action._time = Date.now();
        data.state = state;
        api.addTimelineEvent({
          layerId: ACTIONS_LAYER_ID,
          event: {
            time: action._time,
            title: action.type,
            groupId: action._id,
            subtitle: "start",
            data
          }
        });
      },
      after: function(action, state) {
        var data = {};
        var duration = Date.now() - action._time;
        data.duration = {
          _custom: {
            type: "duration",
            display: duration + "ms",
            tooltip: "Action duration",
            value: duration
          }
        };
        if (action.payload) {
          data.payload = action.payload;
        }
        data.state = state;
        api.addTimelineEvent({
          layerId: ACTIONS_LAYER_ID,
          event: {
            time: Date.now(),
            title: action.type,
            groupId: action._id,
            subtitle: "end",
            data
          }
        });
      }
    });
  });
}
var COLOR_LIME_500 = 8702998;
var COLOR_DARK = 6710886;
var COLOR_WHITE = 16777215;
var TAG_NAMESPACED = {
  label: "namespaced",
  textColor: COLOR_WHITE,
  backgroundColor: COLOR_DARK
};
function extractNameFromPath(path) {
  return path && path !== "root" ? path.split("/").slice(-2, -1)[0] : "Root";
}
function formatStoreForInspectorTree(module, path) {
  return {
    id: path || "root",
    label: extractNameFromPath(path),
    tags: module.namespaced ? [TAG_NAMESPACED] : [],
    children: Object.keys(module._children).map(function(moduleName) {
      return formatStoreForInspectorTree(module._children[moduleName], path + moduleName + "/");
    })
  };
}
function flattenStoreForInspectorTree(result, module, filter, path) {
  if (path.includes(filter)) {
    result.push({
      id: path || "root",
      label: path.endsWith("/") ? path.slice(0, path.length - 1) : path || "Root",
      tags: module.namespaced ? [TAG_NAMESPACED] : []
    });
  }
  Object.keys(module._children).forEach(function(moduleName) {
    flattenStoreForInspectorTree(result, module._children[moduleName], filter, path + moduleName + "/");
  });
}
function formatStoreForInspectorState(module, getters, path) {
  getters = path === "root" ? getters : getters[path];
  var gettersKeys = Object.keys(getters);
  var storeState = {
    state: Object.keys(module.state).map(function(key) {
      return {
        key,
        editable: true,
        value: module.state[key]
      };
    })
  };
  if (gettersKeys.length) {
    var tree = transformPathsToObjectTree(getters);
    storeState.getters = Object.keys(tree).map(function(key) {
      return {
        key: key.endsWith("/") ? extractNameFromPath(key) : key,
        editable: false,
        value: canThrow(function() {
          return tree[key];
        })
      };
    });
  }
  return storeState;
}
function transformPathsToObjectTree(getters) {
  var result = {};
  Object.keys(getters).forEach(function(key) {
    var path = key.split("/");
    if (path.length > 1) {
      var target = result;
      var leafKey = path.pop();
      path.forEach(function(p) {
        if (!target[p]) {
          target[p] = {
            _custom: {
              value: {},
              display: p,
              tooltip: "Module",
              abstract: true
            }
          };
        }
        target = target[p]._custom.value;
      });
      target[leafKey] = canThrow(function() {
        return getters[key];
      });
    } else {
      result[key] = canThrow(function() {
        return getters[key];
      });
    }
  });
  return result;
}
function getStoreModule(moduleMap, path) {
  var names = path.split("/").filter(function(n) {
    return n;
  });
  return names.reduce(function(module, moduleName, i) {
    var child = module[moduleName];
    if (!child) {
      throw new Error('Missing module "' + moduleName + '" for path "' + path + '".');
    }
    return i === names.length - 1 ? child : child._children;
  }, path === "root" ? moduleMap : moduleMap.root._children);
}
function canThrow(cb) {
  try {
    return cb();
  } catch (e) {
    return e;
  }
}
var Module = function Module2(rawModule, runtime) {
  this.runtime = runtime;
  this._children = /* @__PURE__ */ Object.create(null);
  this._rawModule = rawModule;
  var rawState = rawModule.state;
  this.state = (typeof rawState === "function" ? rawState() : rawState) || {};
};
var prototypeAccessors$1 = { namespaced: { configurable: true } };
prototypeAccessors$1.namespaced.get = function() {
  return !!this._rawModule.namespaced;
};
Module.prototype.addChild = function addChild(key, module) {
  this._children[key] = module;
};
Module.prototype.removeChild = function removeChild(key) {
  delete this._children[key];
};
Module.prototype.getChild = function getChild(key) {
  return this._children[key];
};
Module.prototype.hasChild = function hasChild(key) {
  return key in this._children;
};
Module.prototype.update = function update(rawModule) {
  this._rawModule.namespaced = rawModule.namespaced;
  if (rawModule.actions) {
    this._rawModule.actions = rawModule.actions;
  }
  if (rawModule.mutations) {
    this._rawModule.mutations = rawModule.mutations;
  }
  if (rawModule.getters) {
    this._rawModule.getters = rawModule.getters;
  }
};
Module.prototype.forEachChild = function forEachChild(fn) {
  forEachValue(this._children, fn);
};
Module.prototype.forEachGetter = function forEachGetter(fn) {
  if (this._rawModule.getters) {
    forEachValue(this._rawModule.getters, fn);
  }
};
Module.prototype.forEachAction = function forEachAction(fn) {
  if (this._rawModule.actions) {
    forEachValue(this._rawModule.actions, fn);
  }
};
Module.prototype.forEachMutation = function forEachMutation(fn) {
  if (this._rawModule.mutations) {
    forEachValue(this._rawModule.mutations, fn);
  }
};
Object.defineProperties(Module.prototype, prototypeAccessors$1);
var ModuleCollection = function ModuleCollection2(rawRootModule) {
  this.register([], rawRootModule, false);
};
ModuleCollection.prototype.get = function get(path) {
  return path.reduce(function(module, key) {
    return module.getChild(key);
  }, this.root);
};
ModuleCollection.prototype.getNamespace = function getNamespace(path) {
  var module = this.root;
  return path.reduce(function(namespace, key) {
    module = module.getChild(key);
    return namespace + (module.namespaced ? key + "/" : "");
  }, "");
};
ModuleCollection.prototype.update = function update$1(rawRootModule) {
  update2([], this.root, rawRootModule);
};
ModuleCollection.prototype.register = function register(path, rawModule, runtime) {
  var this$1$1 = this;
  if (runtime === void 0)
    runtime = true;
  var newModule = new Module(rawModule, runtime);
  if (path.length === 0) {
    this.root = newModule;
  } else {
    var parent = this.get(path.slice(0, -1));
    parent.addChild(path[path.length - 1], newModule);
  }
  if (rawModule.modules) {
    forEachValue(rawModule.modules, function(rawChildModule, key) {
      this$1$1.register(path.concat(key), rawChildModule, runtime);
    });
  }
};
ModuleCollection.prototype.unregister = function unregister(path) {
  var parent = this.get(path.slice(0, -1));
  var key = path[path.length - 1];
  var child = parent.getChild(key);
  if (!child) {
    return;
  }
  if (!child.runtime) {
    return;
  }
  parent.removeChild(key);
};
ModuleCollection.prototype.isRegistered = function isRegistered(path) {
  var parent = this.get(path.slice(0, -1));
  var key = path[path.length - 1];
  if (parent) {
    return parent.hasChild(key);
  }
  return false;
};
function update2(path, targetModule, newModule) {
  targetModule.update(newModule);
  if (newModule.modules) {
    for (var key in newModule.modules) {
      if (!targetModule.getChild(key)) {
        return;
      }
      update2(path.concat(key), targetModule.getChild(key), newModule.modules[key]);
    }
  }
}
function createStore(options) {
  return new Store(options);
}
var Store = function Store2(options) {
  var this$1$1 = this;
  if (options === void 0)
    options = {};
  var plugins = options.plugins;
  if (plugins === void 0)
    plugins = [];
  var strict = options.strict;
  if (strict === void 0)
    strict = false;
  var devtools = options.devtools;
  this._committing = false;
  this._actions = /* @__PURE__ */ Object.create(null);
  this._actionSubscribers = [];
  this._mutations = /* @__PURE__ */ Object.create(null);
  this._wrappedGetters = /* @__PURE__ */ Object.create(null);
  this._modules = new ModuleCollection(options);
  this._modulesNamespaceMap = /* @__PURE__ */ Object.create(null);
  this._subscribers = [];
  this._makeLocalGettersCache = /* @__PURE__ */ Object.create(null);
  this._devtools = devtools;
  var store2 = this;
  var ref2 = this;
  var dispatch2 = ref2.dispatch;
  var commit2 = ref2.commit;
  this.dispatch = function boundDispatch(type, payload) {
    return dispatch2.call(store2, type, payload);
  };
  this.commit = function boundCommit(type, payload, options2) {
    return commit2.call(store2, type, payload, options2);
  };
  this.strict = strict;
  var state = this._modules.root.state;
  installModule(this, state, [], this._modules.root);
  resetStoreState(this, state);
  plugins.forEach(function(plugin) {
    return plugin(this$1$1);
  });
};
var prototypeAccessors = { state: { configurable: true } };
Store.prototype.install = function install(app, injectKey) {
  app.provide(injectKey || storeKey, this);
  app.config.globalProperties.$store = this;
  var useDevtools = this._devtools !== void 0 ? this._devtools : false;
  if (useDevtools) {
    addDevtools(app, this);
  }
};
prototypeAccessors.state.get = function() {
  return this._state.data;
};
prototypeAccessors.state.set = function(v) {
};
Store.prototype.commit = function commit(_type, _payload, _options) {
  var this$1$1 = this;
  var ref2 = unifyObjectStyle(_type, _payload, _options);
  var type = ref2.type;
  var payload = ref2.payload;
  var mutation = { type, payload };
  var entry = this._mutations[type];
  if (!entry) {
    return;
  }
  this._withCommit(function() {
    entry.forEach(function commitIterator(handler) {
      handler(payload);
    });
  });
  this._subscribers.slice().forEach(function(sub) {
    return sub(mutation, this$1$1.state);
  });
};
Store.prototype.dispatch = function dispatch(_type, _payload) {
  var this$1$1 = this;
  var ref2 = unifyObjectStyle(_type, _payload);
  var type = ref2.type;
  var payload = ref2.payload;
  var action = { type, payload };
  var entry = this._actions[type];
  if (!entry) {
    return;
  }
  try {
    this._actionSubscribers.slice().filter(function(sub) {
      return sub.before;
    }).forEach(function(sub) {
      return sub.before(action, this$1$1.state);
    });
  } catch (e) {
  }
  var result = entry.length > 1 ? Promise.all(entry.map(function(handler) {
    return handler(payload);
  })) : entry[0](payload);
  return new Promise(function(resolve, reject) {
    result.then(function(res) {
      try {
        this$1$1._actionSubscribers.filter(function(sub) {
          return sub.after;
        }).forEach(function(sub) {
          return sub.after(action, this$1$1.state);
        });
      } catch (e) {
      }
      resolve(res);
    }, function(error) {
      try {
        this$1$1._actionSubscribers.filter(function(sub) {
          return sub.error;
        }).forEach(function(sub) {
          return sub.error(action, this$1$1.state, error);
        });
      } catch (e) {
      }
      reject(error);
    });
  });
};
Store.prototype.subscribe = function subscribe(fn, options) {
  return genericSubscribe(fn, this._subscribers, options);
};
Store.prototype.subscribeAction = function subscribeAction(fn, options) {
  var subs = typeof fn === "function" ? { before: fn } : fn;
  return genericSubscribe(subs, this._actionSubscribers, options);
};
Store.prototype.watch = function watch$1(getter, cb, options) {
  var this$1$1 = this;
  return watch(function() {
    return getter(this$1$1.state, this$1$1.getters);
  }, cb, Object.assign({}, options));
};
Store.prototype.replaceState = function replaceState(state) {
  var this$1$1 = this;
  this._withCommit(function() {
    this$1$1._state.data = state;
  });
};
Store.prototype.registerModule = function registerModule(path, rawModule, options) {
  if (options === void 0)
    options = {};
  if (typeof path === "string") {
    path = [path];
  }
  this._modules.register(path, rawModule);
  installModule(this, this.state, path, this._modules.get(path), options.preserveState);
  resetStoreState(this, this.state);
};
Store.prototype.unregisterModule = function unregisterModule(path) {
  var this$1$1 = this;
  if (typeof path === "string") {
    path = [path];
  }
  this._modules.unregister(path);
  this._withCommit(function() {
    var parentState = getNestedState(this$1$1.state, path.slice(0, -1));
    delete parentState[path[path.length - 1]];
  });
  resetStore(this);
};
Store.prototype.hasModule = function hasModule(path) {
  if (typeof path === "string") {
    path = [path];
  }
  return this._modules.isRegistered(path);
};
Store.prototype.hotUpdate = function hotUpdate(newOptions) {
  this._modules.update(newOptions);
  resetStore(this, true);
};
Store.prototype._withCommit = function _withCommit(fn) {
  var committing = this._committing;
  this._committing = true;
  fn();
  this._committing = committing;
};
Object.defineProperties(Store.prototype, prototypeAccessors);
var store = createStore({
  state: {},
  mutations: {},
  actions: {}
});
var modules = {
  namespaced: true,
  state: {
    loginFlag: 0,
    userInfo: {},
    platform: "\u6613\u9CB8\u4E91",
    componentVar: {
      loginWay: "",
      isLoginRegister: true,
      isBasicInfo: false,
      isConcernWeChat: false,
      isWeChatLogin: false
    }
  },
  mutations: {
    SET_LOGIN_FLAG(state, value) {
      console.log(value, "\u6539\u53D8\u767B\u5F55\u72B6\u6001");
      state.loginFlag = value;
    },
    SET_USER_INFO(state, value) {
      console.log(value, "\u6539\u53D8\u7528\u6237\u4FE1\u606F");
      state.userInfo = value;
    },
    SET_PLATFORM(state, value) {
      console.log(value, "\u5E73\u53F0\u4FE1\u606F");
      state.platform = value;
    },
    SET_COMPONENT_VAR(state, value) {
      state.componentVar = __spreadValues(__spreadValues({}, state.componentVar), value);
    }
  },
  actions: {}
};
var _export_sfc$1 = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$8 = defineComponent({
  name: "Clock"
});
const _hoisted_1$8 = {
  class: "icon",
  width: "200",
  height: "200",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
};
const _hoisted_2$7 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M512 896a384 384 0 100-768 384 384 0 000 768zm0 64a448 448 0 110-896 448 448 0 010 896z"
}, null, -1);
const _hoisted_3$7 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M480 256a32 32 0 0132 32v256a32 32 0 01-64 0V288a32 32 0 0132-32z"
}, null, -1);
const _hoisted_4$7 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M480 512h256q32 0 32 32t-32 32H480q-32 0-32-32t32-32z"
}, null, -1);
const _hoisted_5$6 = [
  _hoisted_2$7,
  _hoisted_3$7,
  _hoisted_4$7
];
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("svg", _hoisted_1$8, _hoisted_5$6);
}
var clock = /* @__PURE__ */ _export_sfc$1(_sfc_main$8, [["render", _sfc_render$8]]);
var collectionUtils = { exports: {} };
var utils$h = collectionUtils.exports = {};
utils$h.forEach = function(collection, callback) {
  for (var i = 0; i < collection.length; i++) {
    var result = callback(collection[i]);
    if (result) {
      return result;
    }
  }
};
var elementUtils = function(options) {
  var getState2 = options.stateHandler.getState;
  function isDetectable(element) {
    var state = getState2(element);
    return state && !!state.isDetectable;
  }
  function markAsDetectable(element) {
    getState2(element).isDetectable = true;
  }
  function isBusy(element) {
    return !!getState2(element).busy;
  }
  function markBusy(element, busy) {
    getState2(element).busy = !!busy;
  }
  return {
    isDetectable,
    markAsDetectable,
    isBusy,
    markBusy
  };
};
var listenerHandler = function(idHandler2) {
  var eventListeners = {};
  function getListeners(element) {
    var id = idHandler2.get(element);
    if (id === void 0) {
      return [];
    }
    return eventListeners[id] || [];
  }
  function addListener(element, listener) {
    var id = idHandler2.get(element);
    if (!eventListeners[id]) {
      eventListeners[id] = [];
    }
    eventListeners[id].push(listener);
  }
  function removeListener(element, listener) {
    var listeners = getListeners(element);
    for (var i = 0, len = listeners.length; i < len; ++i) {
      if (listeners[i] === listener) {
        listeners.splice(i, 1);
        break;
      }
    }
  }
  function removeAllListeners(element) {
    var listeners = getListeners(element);
    if (!listeners) {
      return;
    }
    listeners.length = 0;
  }
  return {
    get: getListeners,
    add: addListener,
    removeListener,
    removeAllListeners
  };
};
var idGenerator = function() {
  var idCount = 1;
  function generate() {
    return idCount++;
  }
  return {
    generate
  };
};
var idHandler = function(options) {
  var idGenerator2 = options.idGenerator;
  var getState2 = options.stateHandler.getState;
  function getId(element) {
    var state = getState2(element);
    if (state && state.id !== void 0) {
      return state.id;
    }
    return null;
  }
  function setId(element) {
    var state = getState2(element);
    if (!state) {
      throw new Error("setId required the element to have a resize detection state.");
    }
    var id = idGenerator2.generate();
    state.id = id;
    return id;
  }
  return {
    get: getId,
    set: setId
  };
};
var reporter = function(quiet) {
  function noop() {
  }
  var reporter2 = {
    log: noop,
    warn: noop,
    error: noop
  };
  if (!quiet && window.console) {
    var attachFunction = function(reporter3, name2) {
      reporter3[name2] = function reporterProxy() {
        var f = console[name2];
        if (f.apply) {
          f.apply(console, arguments);
        } else {
          for (var i = 0; i < arguments.length; i++) {
            f(arguments[i]);
          }
        }
      };
    };
    attachFunction(reporter2, "log");
    attachFunction(reporter2, "warn");
    attachFunction(reporter2, "error");
  }
  return reporter2;
};
var browserDetector$2 = { exports: {} };
var detector = browserDetector$2.exports = {};
detector.isIE = function(version2) {
  function isAnyIeVersion() {
    var agent = navigator.userAgent.toLowerCase();
    return agent.indexOf("msie") !== -1 || agent.indexOf("trident") !== -1 || agent.indexOf(" edge/") !== -1;
  }
  if (!isAnyIeVersion()) {
    return false;
  }
  if (!version2) {
    return true;
  }
  var ieVersion = function() {
    var undef, v = 3, div = document.createElement("div"), all2 = div.getElementsByTagName("i");
    do {
      div.innerHTML = "<!--[if gt IE " + ++v + "]><i></i><![endif]-->";
    } while (all2[0]);
    return v > 4 ? v : undef;
  }();
  return version2 === ieVersion;
};
detector.isLegacyOpera = function() {
  return !!window.opera;
};
var utils$g = { exports: {} };
var utils$f = utils$g.exports = {};
utils$f.getOption = getOption$1;
function getOption$1(options, name2, defaultValue) {
  var value = options[name2];
  if ((value === void 0 || value === null) && defaultValue !== void 0) {
    return defaultValue;
  }
  return value;
}
var utils$e = utils$g.exports;
var batchProcessor = function batchProcessorMaker(options) {
  options = options || {};
  var reporter2 = options.reporter;
  var asyncProcess = utils$e.getOption(options, "async", true);
  var autoProcess = utils$e.getOption(options, "auto", true);
  if (autoProcess && !asyncProcess) {
    reporter2 && reporter2.warn("Invalid options combination. auto=true and async=false is invalid. Setting async=true.");
    asyncProcess = true;
  }
  var batch = Batch();
  var asyncFrameHandler;
  var isProcessing = false;
  function addFunction(level, fn) {
    if (!isProcessing && autoProcess && asyncProcess && batch.size() === 0) {
      processBatchAsync();
    }
    batch.add(level, fn);
  }
  function processBatch() {
    isProcessing = true;
    while (batch.size()) {
      var processingBatch = batch;
      batch = Batch();
      processingBatch.process();
    }
    isProcessing = false;
  }
  function forceProcessBatch(localAsyncProcess) {
    if (isProcessing) {
      return;
    }
    if (localAsyncProcess === void 0) {
      localAsyncProcess = asyncProcess;
    }
    if (asyncFrameHandler) {
      cancelFrame(asyncFrameHandler);
      asyncFrameHandler = null;
    }
    if (localAsyncProcess) {
      processBatchAsync();
    } else {
      processBatch();
    }
  }
  function processBatchAsync() {
    asyncFrameHandler = requestFrame(processBatch);
  }
  function cancelFrame(listener) {
    var cancel = clearTimeout;
    return cancel(listener);
  }
  function requestFrame(callback) {
    var raf = function(fn) {
      return setTimeout(fn, 0);
    };
    return raf(callback);
  }
  return {
    add: addFunction,
    force: forceProcessBatch
  };
};
function Batch() {
  var batch = {};
  var size = 0;
  var topLevel = 0;
  var bottomLevel = 0;
  function add(level, fn) {
    if (!fn) {
      fn = level;
      level = 0;
    }
    if (level > topLevel) {
      topLevel = level;
    } else if (level < bottomLevel) {
      bottomLevel = level;
    }
    if (!batch[level]) {
      batch[level] = [];
    }
    batch[level].push(fn);
    size++;
  }
  function process2() {
    for (var level = bottomLevel; level <= topLevel; level++) {
      var fns = batch[level];
      for (var i = 0; i < fns.length; i++) {
        var fn = fns[i];
        fn();
      }
    }
  }
  function getSize() {
    return size;
  }
  return {
    add,
    process: process2,
    size: getSize
  };
}
var prop = "_erd";
function initState(element) {
  element[prop] = {};
  return getState(element);
}
function getState(element) {
  return element[prop];
}
function cleanState(element) {
  delete element[prop];
}
var stateHandler$1 = {
  initState,
  getState,
  cleanState
};
var browserDetector$1 = browserDetector$2.exports;
var object = function(options) {
  options = options || {};
  var reporter2 = options.reporter;
  var batchProcessor2 = options.batchProcessor;
  var getState2 = options.stateHandler.getState;
  if (!reporter2) {
    throw new Error("Missing required dependency: reporter.");
  }
  function addListener(element, listener) {
    function listenerProxy() {
      listener(element);
    }
    if (browserDetector$1.isIE(8)) {
      getState2(element).object = {
        proxy: listenerProxy
      };
      element.attachEvent("onresize", listenerProxy);
    } else {
      var object2 = getObject(element);
      if (!object2) {
        throw new Error("Element is not detectable by this strategy.");
      }
      object2.contentDocument.defaultView.addEventListener("resize", listenerProxy);
    }
  }
  function buildCssTextString(rules) {
    var seperator = options.important ? " !important; " : "; ";
    return (rules.join(seperator) + seperator).trim();
  }
  function makeDetectable(options2, element, callback) {
    if (!callback) {
      callback = element;
      element = options2;
      options2 = null;
    }
    options2 = options2 || {};
    options2.debug;
    function injectObject(element2, callback2) {
      var OBJECT_STYLE = buildCssTextString(["display: block", "position: absolute", "top: 0", "left: 0", "width: 100%", "height: 100%", "border: none", "padding: 0", "margin: 0", "opacity: 0", "z-index: -1000", "pointer-events: none"]);
      var positionCheckPerformed = false;
      var style = window.getComputedStyle(element2);
      var width = element2.offsetWidth;
      var height = element2.offsetHeight;
      getState2(element2).startSize = {
        width,
        height
      };
      function mutateDom() {
        function alterPositionStyles() {
          if (style.position === "static") {
            element2.style.setProperty("position", "relative", options2.important ? "important" : "");
            var removeRelativeStyles = function(reporter3, element3, style2, property) {
              function getNumericalValue(value2) {
                return value2.replace(/[^-\d\.]/g, "");
              }
              var value = style2[property];
              if (value !== "auto" && getNumericalValue(value) !== "0") {
                reporter3.warn("An element that is positioned static has style." + property + "=" + value + " which is ignored due to the static positioning. The element will need to be positioned relative, so the style." + property + " will be set to 0. Element: ", element3);
                element3.style.setProperty(property, "0", options2.important ? "important" : "");
              }
            };
            removeRelativeStyles(reporter2, element2, style, "top");
            removeRelativeStyles(reporter2, element2, style, "right");
            removeRelativeStyles(reporter2, element2, style, "bottom");
            removeRelativeStyles(reporter2, element2, style, "left");
          }
        }
        function onObjectLoad() {
          if (!positionCheckPerformed) {
            alterPositionStyles();
          }
          function getDocument(element3, callback3) {
            if (!element3.contentDocument) {
              var state = getState2(element3);
              if (state.checkForObjectDocumentTimeoutId) {
                window.clearTimeout(state.checkForObjectDocumentTimeoutId);
              }
              state.checkForObjectDocumentTimeoutId = setTimeout(function checkForObjectDocument() {
                state.checkForObjectDocumentTimeoutId = 0;
                getDocument(element3, callback3);
              }, 100);
              return;
            }
            callback3(element3.contentDocument);
          }
          var objectElement = this;
          getDocument(objectElement, function onObjectDocumentReady(objectDocument) {
            callback2(element2);
          });
        }
        if (style.position !== "") {
          alterPositionStyles();
          positionCheckPerformed = true;
        }
        var object2 = document.createElement("object");
        object2.style.cssText = OBJECT_STYLE;
        object2.tabIndex = -1;
        object2.type = "text/html";
        object2.setAttribute("aria-hidden", "true");
        object2.onload = onObjectLoad;
        if (!browserDetector$1.isIE()) {
          object2.data = "about:blank";
        }
        if (!getState2(element2)) {
          return;
        }
        element2.appendChild(object2);
        getState2(element2).object = object2;
        if (browserDetector$1.isIE()) {
          object2.data = "about:blank";
        }
      }
      if (batchProcessor2) {
        batchProcessor2.add(mutateDom);
      } else {
        mutateDom();
      }
    }
    if (browserDetector$1.isIE(8)) {
      callback(element);
    } else {
      injectObject(element, callback);
    }
  }
  function getObject(element) {
    return getState2(element).object;
  }
  function uninstall(element) {
    if (!getState2(element)) {
      return;
    }
    var object2 = getObject(element);
    if (!object2) {
      return;
    }
    if (browserDetector$1.isIE(8)) {
      element.detachEvent("onresize", object2.proxy);
    } else {
      element.removeChild(object2);
    }
    if (getState2(element).checkForObjectDocumentTimeoutId) {
      window.clearTimeout(getState2(element).checkForObjectDocumentTimeoutId);
    }
    delete getState2(element).object;
  }
  return {
    makeDetectable,
    addListener,
    uninstall
  };
};
var forEach$2 = collectionUtils.exports.forEach;
var scroll = function(options) {
  options = options || {};
  var reporter2 = options.reporter;
  var batchProcessor2 = options.batchProcessor;
  var getState2 = options.stateHandler.getState;
  options.stateHandler.hasState;
  var idHandler2 = options.idHandler;
  if (!batchProcessor2) {
    throw new Error("Missing required dependency: batchProcessor");
  }
  if (!reporter2) {
    throw new Error("Missing required dependency: reporter.");
  }
  var scrollbarSizes = getScrollbarSizes();
  var styleId = "erd_scroll_detection_scrollbar_style";
  var detectionContainerClass = "erd_scroll_detection_container";
  function initDocument(targetDocument) {
    injectScrollStyle(targetDocument, styleId, detectionContainerClass);
  }
  initDocument(window.document);
  function buildCssTextString(rules) {
    var seperator = options.important ? " !important; " : "; ";
    return (rules.join(seperator) + seperator).trim();
  }
  function getScrollbarSizes() {
    var width = 500;
    var height = 500;
    var child = document.createElement("div");
    child.style.cssText = buildCssTextString(["position: absolute", "width: " + width * 2 + "px", "height: " + height * 2 + "px", "visibility: hidden", "margin: 0", "padding: 0"]);
    var container = document.createElement("div");
    container.style.cssText = buildCssTextString(["position: absolute", "width: " + width + "px", "height: " + height + "px", "overflow: scroll", "visibility: none", "top: " + -width * 3 + "px", "left: " + -height * 3 + "px", "visibility: hidden", "margin: 0", "padding: 0"]);
    container.appendChild(child);
    document.body.insertBefore(container, document.body.firstChild);
    var widthSize = width - container.clientWidth;
    var heightSize = height - container.clientHeight;
    document.body.removeChild(container);
    return {
      width: widthSize,
      height: heightSize
    };
  }
  function injectScrollStyle(targetDocument, styleId2, containerClass) {
    function injectStyle(style2, method) {
      method = method || function(element) {
        targetDocument.head.appendChild(element);
      };
      var styleElement = targetDocument.createElement("style");
      styleElement.innerHTML = style2;
      styleElement.id = styleId2;
      method(styleElement);
      return styleElement;
    }
    if (!targetDocument.getElementById(styleId2)) {
      var containerAnimationClass = containerClass + "_animation";
      var containerAnimationActiveClass = containerClass + "_animation_active";
      var style = "/* Created by the element-resize-detector library. */\n";
      style += "." + containerClass + " > div::-webkit-scrollbar { " + buildCssTextString(["display: none"]) + " }\n\n";
      style += "." + containerAnimationActiveClass + " { " + buildCssTextString(["-webkit-animation-duration: 0.1s", "animation-duration: 0.1s", "-webkit-animation-name: " + containerAnimationClass, "animation-name: " + containerAnimationClass]) + " }\n";
      style += "@-webkit-keyframes " + containerAnimationClass + " { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 1; } }\n";
      style += "@keyframes " + containerAnimationClass + " { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 1; } }";
      injectStyle(style);
    }
  }
  function addAnimationClass(element) {
    element.className += " " + detectionContainerClass + "_animation_active";
  }
  function addEvent(el, name2, cb) {
    if (el.addEventListener) {
      el.addEventListener(name2, cb);
    } else if (el.attachEvent) {
      el.attachEvent("on" + name2, cb);
    } else {
      return reporter2.error("[scroll] Don't know how to add event listeners.");
    }
  }
  function removeEvent(el, name2, cb) {
    if (el.removeEventListener) {
      el.removeEventListener(name2, cb);
    } else if (el.detachEvent) {
      el.detachEvent("on" + name2, cb);
    } else {
      return reporter2.error("[scroll] Don't know how to remove event listeners.");
    }
  }
  function getExpandElement(element) {
    return getState2(element).container.childNodes[0].childNodes[0].childNodes[0];
  }
  function getShrinkElement(element) {
    return getState2(element).container.childNodes[0].childNodes[0].childNodes[1];
  }
  function addListener(element, listener) {
    var listeners = getState2(element).listeners;
    if (!listeners.push) {
      throw new Error("Cannot add listener to an element that is not detectable.");
    }
    getState2(element).listeners.push(listener);
  }
  function makeDetectable(options2, element, callback) {
    if (!callback) {
      callback = element;
      element = options2;
      options2 = null;
    }
    options2 = options2 || {};
    function debug() {
      if (options2.debug) {
        var args = Array.prototype.slice.call(arguments);
        args.unshift(idHandler2.get(element), "Scroll: ");
        if (reporter2.log.apply) {
          reporter2.log.apply(null, args);
        } else {
          for (var i = 0; i < args.length; i++) {
            reporter2.log(args[i]);
          }
        }
      }
    }
    function isDetached(element2) {
      function isInDocument(element3) {
        var isInShadowRoot = element3.getRootNode && element3.getRootNode().contains(element3);
        return element3 === element3.ownerDocument.body || element3.ownerDocument.body.contains(element3) || isInShadowRoot;
      }
      if (!isInDocument(element2)) {
        return true;
      }
      if (window.getComputedStyle(element2) === null) {
        return true;
      }
      return false;
    }
    function isUnrendered(element2) {
      var container = getState2(element2).container.childNodes[0];
      var style = window.getComputedStyle(container);
      return !style.width || style.width.indexOf("px") === -1;
    }
    function getStyle() {
      var elementStyle = window.getComputedStyle(element);
      var style = {};
      style.position = elementStyle.position;
      style.width = element.offsetWidth;
      style.height = element.offsetHeight;
      style.top = elementStyle.top;
      style.right = elementStyle.right;
      style.bottom = elementStyle.bottom;
      style.left = elementStyle.left;
      style.widthCSS = elementStyle.width;
      style.heightCSS = elementStyle.height;
      return style;
    }
    function storeStartSize() {
      var style = getStyle();
      getState2(element).startSize = {
        width: style.width,
        height: style.height
      };
      debug("Element start size", getState2(element).startSize);
    }
    function initListeners() {
      getState2(element).listeners = [];
    }
    function storeStyle() {
      debug("storeStyle invoked.");
      if (!getState2(element)) {
        debug("Aborting because element has been uninstalled");
        return;
      }
      var style = getStyle();
      getState2(element).style = style;
    }
    function storeCurrentSize(element2, width, height) {
      getState2(element2).lastWidth = width;
      getState2(element2).lastHeight = height;
    }
    function getExpandChildElement(element2) {
      return getExpandElement(element2).childNodes[0];
    }
    function getWidthOffset() {
      return 2 * scrollbarSizes.width + 1;
    }
    function getHeightOffset() {
      return 2 * scrollbarSizes.height + 1;
    }
    function getExpandWidth(width) {
      return width + 10 + getWidthOffset();
    }
    function getExpandHeight(height) {
      return height + 10 + getHeightOffset();
    }
    function getShrinkWidth(width) {
      return width * 2 + getWidthOffset();
    }
    function getShrinkHeight(height) {
      return height * 2 + getHeightOffset();
    }
    function positionScrollbars(element2, width, height) {
      var expand = getExpandElement(element2);
      var shrink = getShrinkElement(element2);
      var expandWidth = getExpandWidth(width);
      var expandHeight = getExpandHeight(height);
      var shrinkWidth = getShrinkWidth(width);
      var shrinkHeight = getShrinkHeight(height);
      expand.scrollLeft = expandWidth;
      expand.scrollTop = expandHeight;
      shrink.scrollLeft = shrinkWidth;
      shrink.scrollTop = shrinkHeight;
    }
    function injectContainerElement() {
      var container = getState2(element).container;
      if (!container) {
        container = document.createElement("div");
        container.className = detectionContainerClass;
        container.style.cssText = buildCssTextString(["visibility: hidden", "display: inline", "width: 0px", "height: 0px", "z-index: -1", "overflow: hidden", "margin: 0", "padding: 0"]);
        getState2(element).container = container;
        addAnimationClass(container);
        element.appendChild(container);
        var onAnimationStart = function() {
          getState2(element).onRendered && getState2(element).onRendered();
        };
        addEvent(container, "animationstart", onAnimationStart);
        getState2(element).onAnimationStart = onAnimationStart;
      }
      return container;
    }
    function injectScrollElements() {
      function alterPositionStyles() {
        var style = getState2(element).style;
        if (style.position === "static") {
          element.style.setProperty("position", "relative", options2.important ? "important" : "");
          var removeRelativeStyles = function(reporter3, element2, style2, property) {
            function getNumericalValue(value2) {
              return value2.replace(/[^-\d\.]/g, "");
            }
            var value = style2[property];
            if (value !== "auto" && getNumericalValue(value) !== "0") {
              reporter3.warn("An element that is positioned static has style." + property + "=" + value + " which is ignored due to the static positioning. The element will need to be positioned relative, so the style." + property + " will be set to 0. Element: ", element2);
              element2.style[property] = 0;
            }
          };
          removeRelativeStyles(reporter2, element, style, "top");
          removeRelativeStyles(reporter2, element, style, "right");
          removeRelativeStyles(reporter2, element, style, "bottom");
          removeRelativeStyles(reporter2, element, style, "left");
        }
      }
      function getLeftTopBottomRightCssText(left, top, bottom, right) {
        left = !left ? "0" : left + "px";
        top = !top ? "0" : top + "px";
        bottom = !bottom ? "0" : bottom + "px";
        right = !right ? "0" : right + "px";
        return ["left: " + left, "top: " + top, "right: " + right, "bottom: " + bottom];
      }
      debug("Injecting elements");
      if (!getState2(element)) {
        debug("Aborting because element has been uninstalled");
        return;
      }
      alterPositionStyles();
      var rootContainer = getState2(element).container;
      if (!rootContainer) {
        rootContainer = injectContainerElement();
      }
      var scrollbarWidth = scrollbarSizes.width;
      var scrollbarHeight = scrollbarSizes.height;
      var containerContainerStyle = buildCssTextString(["position: absolute", "flex: none", "overflow: hidden", "z-index: -1", "visibility: hidden", "width: 100%", "height: 100%", "left: 0px", "top: 0px"]);
      var containerStyle = buildCssTextString(["position: absolute", "flex: none", "overflow: hidden", "z-index: -1", "visibility: hidden"].concat(getLeftTopBottomRightCssText(-(1 + scrollbarWidth), -(1 + scrollbarHeight), -scrollbarHeight, -scrollbarWidth)));
      var expandStyle = buildCssTextString(["position: absolute", "flex: none", "overflow: scroll", "z-index: -1", "visibility: hidden", "width: 100%", "height: 100%"]);
      var shrinkStyle = buildCssTextString(["position: absolute", "flex: none", "overflow: scroll", "z-index: -1", "visibility: hidden", "width: 100%", "height: 100%"]);
      var expandChildStyle = buildCssTextString(["position: absolute", "left: 0", "top: 0"]);
      var shrinkChildStyle = buildCssTextString(["position: absolute", "width: 200%", "height: 200%"]);
      var containerContainer = document.createElement("div");
      var container = document.createElement("div");
      var expand = document.createElement("div");
      var expandChild = document.createElement("div");
      var shrink = document.createElement("div");
      var shrinkChild = document.createElement("div");
      containerContainer.dir = "ltr";
      containerContainer.style.cssText = containerContainerStyle;
      containerContainer.className = detectionContainerClass;
      container.className = detectionContainerClass;
      container.style.cssText = containerStyle;
      expand.style.cssText = expandStyle;
      expandChild.style.cssText = expandChildStyle;
      shrink.style.cssText = shrinkStyle;
      shrinkChild.style.cssText = shrinkChildStyle;
      expand.appendChild(expandChild);
      shrink.appendChild(shrinkChild);
      container.appendChild(expand);
      container.appendChild(shrink);
      containerContainer.appendChild(container);
      rootContainer.appendChild(containerContainer);
      function onExpandScroll() {
        var state = getState2(element);
        if (state && state.onExpand) {
          state.onExpand();
        } else {
          debug("Aborting expand scroll handler: element has been uninstalled");
        }
      }
      function onShrinkScroll() {
        var state = getState2(element);
        if (state && state.onShrink) {
          state.onShrink();
        } else {
          debug("Aborting shrink scroll handler: element has been uninstalled");
        }
      }
      addEvent(expand, "scroll", onExpandScroll);
      addEvent(shrink, "scroll", onShrinkScroll);
      getState2(element).onExpandScroll = onExpandScroll;
      getState2(element).onShrinkScroll = onShrinkScroll;
    }
    function registerListenersAndPositionElements() {
      function updateChildSizes(element2, width, height) {
        var expandChild = getExpandChildElement(element2);
        var expandWidth = getExpandWidth(width);
        var expandHeight = getExpandHeight(height);
        expandChild.style.setProperty("width", expandWidth + "px", options2.important ? "important" : "");
        expandChild.style.setProperty("height", expandHeight + "px", options2.important ? "important" : "");
      }
      function updateDetectorElements(done) {
        var width = element.offsetWidth;
        var height = element.offsetHeight;
        var sizeChanged = width !== getState2(element).lastWidth || height !== getState2(element).lastHeight;
        debug("Storing current size", width, height);
        storeCurrentSize(element, width, height);
        batchProcessor2.add(0, function performUpdateChildSizes() {
          if (!sizeChanged) {
            return;
          }
          if (!getState2(element)) {
            debug("Aborting because element has been uninstalled");
            return;
          }
          if (!areElementsInjected()) {
            debug("Aborting because element container has not been initialized");
            return;
          }
          if (options2.debug) {
            var w = element.offsetWidth;
            var h = element.offsetHeight;
            if (w !== width || h !== height) {
              reporter2.warn(idHandler2.get(element), "Scroll: Size changed before updating detector elements.");
            }
          }
          updateChildSizes(element, width, height);
        });
        batchProcessor2.add(1, function updateScrollbars() {
          if (!getState2(element)) {
            debug("Aborting because element has been uninstalled");
            return;
          }
          if (!areElementsInjected()) {
            debug("Aborting because element container has not been initialized");
            return;
          }
          positionScrollbars(element, width, height);
        });
        if (sizeChanged && done) {
          batchProcessor2.add(2, function() {
            if (!getState2(element)) {
              debug("Aborting because element has been uninstalled");
              return;
            }
            if (!areElementsInjected()) {
              debug("Aborting because element container has not been initialized");
              return;
            }
            done();
          });
        }
      }
      function areElementsInjected() {
        return !!getState2(element).container;
      }
      function notifyListenersIfNeeded() {
        function isFirstNotify() {
          return getState2(element).lastNotifiedWidth === void 0;
        }
        debug("notifyListenersIfNeeded invoked");
        var state = getState2(element);
        if (isFirstNotify() && state.lastWidth === state.startSize.width && state.lastHeight === state.startSize.height) {
          return debug("Not notifying: Size is the same as the start size, and there has been no notification yet.");
        }
        if (state.lastWidth === state.lastNotifiedWidth && state.lastHeight === state.lastNotifiedHeight) {
          return debug("Not notifying: Size already notified");
        }
        debug("Current size not notified, notifying...");
        state.lastNotifiedWidth = state.lastWidth;
        state.lastNotifiedHeight = state.lastHeight;
        forEach$2(getState2(element).listeners, function(listener) {
          listener(element);
        });
      }
      function handleRender() {
        debug("startanimation triggered.");
        if (isUnrendered(element)) {
          debug("Ignoring since element is still unrendered...");
          return;
        }
        debug("Element rendered.");
        var expand = getExpandElement(element);
        var shrink = getShrinkElement(element);
        if (expand.scrollLeft === 0 || expand.scrollTop === 0 || shrink.scrollLeft === 0 || shrink.scrollTop === 0) {
          debug("Scrollbars out of sync. Updating detector elements...");
          updateDetectorElements(notifyListenersIfNeeded);
        }
      }
      function handleScroll() {
        debug("Scroll detected.");
        if (isUnrendered(element)) {
          debug("Scroll event fired while unrendered. Ignoring...");
          return;
        }
        updateDetectorElements(notifyListenersIfNeeded);
      }
      debug("registerListenersAndPositionElements invoked.");
      if (!getState2(element)) {
        debug("Aborting because element has been uninstalled");
        return;
      }
      getState2(element).onRendered = handleRender;
      getState2(element).onExpand = handleScroll;
      getState2(element).onShrink = handleScroll;
      var style = getState2(element).style;
      updateChildSizes(element, style.width, style.height);
    }
    function finalizeDomMutation() {
      debug("finalizeDomMutation invoked.");
      if (!getState2(element)) {
        debug("Aborting because element has been uninstalled");
        return;
      }
      var style = getState2(element).style;
      storeCurrentSize(element, style.width, style.height);
      positionScrollbars(element, style.width, style.height);
    }
    function ready() {
      callback(element);
    }
    function install2() {
      debug("Installing...");
      initListeners();
      storeStartSize();
      batchProcessor2.add(0, storeStyle);
      batchProcessor2.add(1, injectScrollElements);
      batchProcessor2.add(2, registerListenersAndPositionElements);
      batchProcessor2.add(3, finalizeDomMutation);
      batchProcessor2.add(4, ready);
    }
    debug("Making detectable...");
    if (isDetached(element)) {
      debug("Element is detached");
      injectContainerElement();
      debug("Waiting until element is attached...");
      getState2(element).onRendered = function() {
        debug("Element is now attached");
        install2();
      };
    } else {
      install2();
    }
  }
  function uninstall(element) {
    var state = getState2(element);
    if (!state) {
      return;
    }
    state.onExpandScroll && removeEvent(getExpandElement(element), "scroll", state.onExpandScroll);
    state.onShrinkScroll && removeEvent(getShrinkElement(element), "scroll", state.onShrinkScroll);
    state.onAnimationStart && removeEvent(state.container, "animationstart", state.onAnimationStart);
    state.container && element.removeChild(state.container);
  }
  return {
    makeDetectable,
    addListener,
    uninstall,
    initDocument
  };
};
var forEach$1 = collectionUtils.exports.forEach;
var elementUtilsMaker = elementUtils;
var listenerHandlerMaker = listenerHandler;
var idGeneratorMaker = idGenerator;
var idHandlerMaker = idHandler;
var reporterMaker = reporter;
var browserDetector = browserDetector$2.exports;
var batchProcessorMaker2 = batchProcessor;
var stateHandler = stateHandler$1;
var objectStrategyMaker = object;
var scrollStrategyMaker = scroll;
function isCollection(obj) {
  return Array.isArray(obj) || obj.length !== void 0;
}
function toArray(collection) {
  if (!Array.isArray(collection)) {
    var array = [];
    forEach$1(collection, function(obj) {
      array.push(obj);
    });
    return array;
  } else {
    return collection;
  }
}
function isElement(obj) {
  return obj && obj.nodeType === 1;
}
var elementResizeDetector = function(options) {
  options = options || {};
  var idHandler2;
  if (options.idHandler) {
    idHandler2 = {
      get: function(element) {
        return options.idHandler.get(element, true);
      },
      set: options.idHandler.set
    };
  } else {
    var idGenerator2 = idGeneratorMaker();
    var defaultIdHandler = idHandlerMaker({
      idGenerator: idGenerator2,
      stateHandler
    });
    idHandler2 = defaultIdHandler;
  }
  var reporter2 = options.reporter;
  if (!reporter2) {
    var quiet = reporter2 === false;
    reporter2 = reporterMaker(quiet);
  }
  var batchProcessor2 = getOption(options, "batchProcessor", batchProcessorMaker2({ reporter: reporter2 }));
  var globalOptions = {};
  globalOptions.callOnAdd = !!getOption(options, "callOnAdd", true);
  globalOptions.debug = !!getOption(options, "debug", false);
  var eventListenerHandler = listenerHandlerMaker(idHandler2);
  var elementUtils2 = elementUtilsMaker({
    stateHandler
  });
  var detectionStrategy;
  var desiredStrategy = getOption(options, "strategy", "object");
  var importantCssRules = getOption(options, "important", false);
  var strategyOptions = {
    reporter: reporter2,
    batchProcessor: batchProcessor2,
    stateHandler,
    idHandler: idHandler2,
    important: importantCssRules
  };
  if (desiredStrategy === "scroll") {
    if (browserDetector.isLegacyOpera()) {
      reporter2.warn("Scroll strategy is not supported on legacy Opera. Changing to object strategy.");
      desiredStrategy = "object";
    } else if (browserDetector.isIE(9)) {
      reporter2.warn("Scroll strategy is not supported on IE9. Changing to object strategy.");
      desiredStrategy = "object";
    }
  }
  if (desiredStrategy === "scroll") {
    detectionStrategy = scrollStrategyMaker(strategyOptions);
  } else if (desiredStrategy === "object") {
    detectionStrategy = objectStrategyMaker(strategyOptions);
  } else {
    throw new Error("Invalid strategy name: " + desiredStrategy);
  }
  var onReadyCallbacks = {};
  function listenTo(options2, elements, listener) {
    function onResizeCallback(element) {
      var listeners = eventListenerHandler.get(element);
      forEach$1(listeners, function callListenerProxy(listener2) {
        listener2(element);
      });
    }
    function addListener(callOnAdd2, element, listener2) {
      eventListenerHandler.add(element, listener2);
      if (callOnAdd2) {
        listener2(element);
      }
    }
    if (!listener) {
      listener = elements;
      elements = options2;
      options2 = {};
    }
    if (!elements) {
      throw new Error("At least one element required.");
    }
    if (!listener) {
      throw new Error("Listener required.");
    }
    if (isElement(elements)) {
      elements = [elements];
    } else if (isCollection(elements)) {
      elements = toArray(elements);
    } else {
      return reporter2.error("Invalid arguments. Must be a DOM element or a collection of DOM elements.");
    }
    var elementsReady = 0;
    var callOnAdd = getOption(options2, "callOnAdd", globalOptions.callOnAdd);
    var onReadyCallback = getOption(options2, "onReady", function noop() {
    });
    var debug = getOption(options2, "debug", globalOptions.debug);
    forEach$1(elements, function attachListenerToElement(element) {
      if (!stateHandler.getState(element)) {
        stateHandler.initState(element);
        idHandler2.set(element);
      }
      var id = idHandler2.get(element);
      debug && reporter2.log("Attaching listener to element", id, element);
      if (!elementUtils2.isDetectable(element)) {
        debug && reporter2.log(id, "Not detectable.");
        if (elementUtils2.isBusy(element)) {
          debug && reporter2.log(id, "System busy making it detectable");
          addListener(callOnAdd, element, listener);
          onReadyCallbacks[id] = onReadyCallbacks[id] || [];
          onReadyCallbacks[id].push(function onReady() {
            elementsReady++;
            if (elementsReady === elements.length) {
              onReadyCallback();
            }
          });
          return;
        }
        debug && reporter2.log(id, "Making detectable...");
        elementUtils2.markBusy(element, true);
        return detectionStrategy.makeDetectable({ debug, important: importantCssRules }, element, function onElementDetectable(element2) {
          debug && reporter2.log(id, "onElementDetectable");
          if (stateHandler.getState(element2)) {
            elementUtils2.markAsDetectable(element2);
            elementUtils2.markBusy(element2, false);
            detectionStrategy.addListener(element2, onResizeCallback);
            addListener(callOnAdd, element2, listener);
            var state = stateHandler.getState(element2);
            if (state && state.startSize) {
              var width = element2.offsetWidth;
              var height = element2.offsetHeight;
              if (state.startSize.width !== width || state.startSize.height !== height) {
                onResizeCallback(element2);
              }
            }
            if (onReadyCallbacks[id]) {
              forEach$1(onReadyCallbacks[id], function(callback) {
                callback();
              });
            }
          } else {
            debug && reporter2.log(id, "Element uninstalled before being detectable.");
          }
          delete onReadyCallbacks[id];
          elementsReady++;
          if (elementsReady === elements.length) {
            onReadyCallback();
          }
        });
      }
      debug && reporter2.log(id, "Already detecable, adding listener.");
      addListener(callOnAdd, element, listener);
      elementsReady++;
    });
    if (elementsReady === elements.length) {
      onReadyCallback();
    }
  }
  function uninstall(elements) {
    if (!elements) {
      return reporter2.error("At least one element is required.");
    }
    if (isElement(elements)) {
      elements = [elements];
    } else if (isCollection(elements)) {
      elements = toArray(elements);
    } else {
      return reporter2.error("Invalid arguments. Must be a DOM element or a collection of DOM elements.");
    }
    forEach$1(elements, function(element) {
      eventListenerHandler.removeAllListeners(element);
      detectionStrategy.uninstall(element);
      stateHandler.cleanState(element);
    });
  }
  function initDocument(targetDocument) {
    detectionStrategy.initDocument && detectionStrategy.initDocument(targetDocument);
  }
  return {
    listenTo,
    removeListener: eventListenerHandler.removeListener,
    removeAllListeners: eventListenerHandler.removeAllListeners,
    uninstall,
    initDocument
  };
};
function getOption(options, name2, defaultValue) {
  var value = options[name2];
  if ((value === void 0 || value === null) && defaultValue !== void 0) {
    return defaultValue;
  }
  return value;
}
var _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$7 = {
  name: "LoginDialog",
  components: {},
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    console.log($this.$parent, "$this");
    const urlAxios = appContext.config.globalProperties.awsuiaxios;
    let loginForm = reactive({
      phone: "",
      captchaCode: ""
    });
    let loginFormRef = ref(null);
    let intervalTimer = ref(null);
    let state = reactive({
      btnText: "\u767B\u5F55 / \u5F00\u901A",
      validFlag: null,
      loginLoading: false,
      tipText: "\u8BF7\u4F7F\u7528\u624B\u673A\u53F7\u767B\u5F55",
      showCodeBtn: false,
      disabledCodeBtn: true,
      isCaptchaInput: false,
      codeArr: [],
      defaultBtn: true,
      codeCurrenIndex: 0,
      mobileFocus: false,
      codeInputArr: [],
      codeValidator: {
        status: "",
        txt: ""
      },
      disabledLoginRegister: true,
      codeBtnText: "\u83B7\u53D6\u9A8C\u8BC1\u7801",
      isShowAgreement: false
    });
    const validPhone = (rule, value, callback) => {
      if (value) {
        let reg = /^1(3[0-9]|4[01456879]|5[0-35-9]|6[2567]|7[0-8]|8[0-9]|9[0-35-9])\d{8}$/;
        if (!reg.test(value)) {
          state.disabledCodeBtn = true;
        } else {
          state.disabledCodeBtn = false;
          callback();
        }
      } else {
        state.disabledCodeBtn = true;
        state.showCodeBtn = true;
      }
    };
    let loginRule = reactive({
      phone: [
        { validator: validPhone, trigger: ["blur", "change"] }
      ]
    });
    onBeforeMount(() => {
      state.loginLoading = true;
      setTimeout(() => {
        state.loginLoading = false;
      }, 300);
    });
    onMounted(() => {
      for (var i = 0; i < 6; i++) {
        state.codeArr.push({
          value: i,
          active: false,
          disabled: true
        });
      }
      document.addEventListener("keydown", (e) => {
        e = e ? e : event;
        if (e.keyCode === 8) {
          if (state.isCaptchaInput && !state.mobileFocus) {
            state.codeArr[state.codeCurrenIndex].active = true;
            state.codeArr[state.codeCurrenIndex].disabled = false;
            if (state.codeCurrenIndex !== state.codeArr.length - 1) {
              state.codeArr[state.codeCurrenIndex + 1].active = false;
              state.codeArr[state.codeCurrenIndex + 1].disabled = true;
            }
            nextTick(() => {
              $this.$refs["code-input" + state.codeCurrenIndex][0].value = "";
              $this.$refs["code-input" + state.codeCurrenIndex][0].focus();
              if (state.codeCurrenIndex > 0) {
                state.codeCurrenIndex--;
              } else {
                state.codeCurrenIndex = 0;
              }
            });
          }
        }
        if (e.keyCode === 13 && loginForm.phone && loginForm.captchaCode && !state.disabledLoginRegister) {
          console.log("\u56DE\u8F66\u89E6\u53D1");
          handleLoginRegister();
        }
      });
      document.addEventListener("paste", (event2) => {
        if (state.isCaptchaInput && !state.mobileFocus) {
          state.codeInputArr = [];
          let text = (event2.clipboardData || window.clipboardData).getData("text");
          let arrtext = text.split("");
          if (arrtext.length === 6) {
            state.codeInputArr = arrtext;
            state.codeInputArr.forEach((item, i2) => {
              state.codeArr[i2].active = true;
              state.codeArr[i2].disabled = true;
              if (i2 === state.codeArr.length - 1) {
                state.codeArr[i2].active = true;
                state.codeArr[i2].disabled = false;
              }
              nextTick(() => {
                if (!Number.isNaN(parseInt(item))) {
                  $this.$refs["code-input" + i2][0].value = parseInt(item);
                  if (i2 === state.codeArr.length - 1) {
                    $this.$refs["code-input" + i2][0].focus();
                  }
                }
              });
            });
          }
        }
      });
    });
    let codeInputValue = (e, index) => {
      e.target.value = e.target.value.replace(/[^\d]/g, "");
      if (e.target.value !== "") {
        state.codeValidator.status = "";
        state.codeValidator.txt = "";
        state.codeCurrenIndex = index;
        let indexOf = false;
        state.codeArr[index].active = true;
        state.codeArr[index].disabled = true;
        if (index !== state.codeArr.length - 1) {
          state.codeArr[index + 1].active = true;
          state.codeArr[index + 1].disabled = false;
          nextTick(() => {
            $this.$refs["code-input" + (index + 1)][0].focus();
          });
        }
        if (state.codeInputArr.length < 6) {
          if (state.codeInputArr.length > 0) {
            state.codeInputArr.forEach((_, i) => {
              if (i === index) {
                state.codeInputArr[i] = e.target.value;
                indexOf = true;
                return;
              }
            });
          }
          if (!indexOf) {
            state.codeInputArr.push(e.target.value);
          }
        }
        if (state.codeInputArr.length === 6) {
          state.codeInputArr.forEach((item, i) => {
            if (i === index) {
              e.target.value;
            }
          });
          loginForm.captchaCode = state.codeInputArr.join("");
          urlAxios.post({
            url: "jd",
            data: {
              cmd: "CONSOLE_M_MODELTEMPLATE_USER_LOGIN",
              code: loginForm.captchaCode,
              mobile: loginForm.phone
            }
          }).then((res) => {
            console.log(res, "\u6821\u9A8C\u9A8C\u8BC1\u7801");
            if (res.code === 0) {
              state.validFlag = "\u5DF2\u6CE8\u518C";
              state.disabledLoginRegister = false;
              state.btnText = "\u767B\u5F55";
              $this.$store.commit("publishModel/SET_USER_INFO", res.data);
            } else if (res.code === -100) {
              state.validFlag = "\u672A\u6CE8\u518C";
              state.disabledLoginRegister = false;
              state.isShowAgreement = true;
              sessionStorage.setItem("phone", JSON.stringify(loginForm.phone));
              state.btnText = "\u5F00\u901A";
            } else {
              state.validFlag = null;
              state.btnText = "\u767B\u5F55 / \u5F00\u901A";
              state.disabledLoginRegister = true;
              state.isShowAgreement = false;
              setTimeout(() => {
                initCodeArrItemDefault(true);
              }, 300);
            }
          }).catch((err) => {
            console.log(err, "\u6821\u9A8C\u9A8C\u8BC1\u7801\u5931\u8D25");
            state.disabledLoginRegister = true;
          });
        }
      }
    };
    let inputFocus = () => {
      nextTick(() => {
        $this.$refs.phoneInputRef.focus();
      });
    };
    let initCodeArrItemDefault = (BooleanVal) => {
      state.defaultBtn = true;
      state.codeInputArr = [];
      if (BooleanVal) {
        state.codeValidator.status = "error";
        state.codeValidator.txt = "\u9A8C\u8BC1\u7801\u9519\u8BEF\uFF0C\u8BF7\u91CD\u65B0\u8F93\u5165";
      } else {
        state.codeValidator.status = "";
        state.codeValidator.txt = "";
      }
      state.codeArr.forEach((item, i) => {
        nextTick(() => {
          $this.$refs["code-input" + i][0].value = "";
        });
        item.active = false;
        item.disabled = true;
      });
      state.codeArr[0].active = true;
      state.codeArr[0].disabled = false;
      nextTick(() => {
        $this.$refs["code-input0"][0].focus();
      });
    };
    const handleLoginRegister = () => {
      if (state.validFlag === "\u5DF2\u6CE8\u518C") {
        $this.$store.commit("publishModel/SET_LOGIN_FLAG", 1);
      } else if (state.validFlag === "\u672A\u6CE8\u518C") {
        $this.$store.commit("publishModel/SET_COMPONENT_VAR", {
          loginWay: "phone",
          isLoginRegister: false,
          isBasicInfo: true,
          isConcernWeChat: false,
          isWeChatLogin: false
        });
        $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
      }
    };
    const deletePhone = (ev) => {
      if (ev.keyCode === 8) {
        state.isCaptchaInput = false;
        state.codeBtnText = "\u83B7\u53D6\u9A8C\u8BC1\u7801";
        initCodeArrItemDefault();
        window.clearInterval(intervalTimer.value);
      }
    };
    const handleGetCode = () => {
      loginFormRef.value.validate((valid) => {
        if (!valid) {
          state.tipText = "\u8BF7\u4F7F\u7528\u624B\u673A\u53F7\u767B\u5F55";
          state.isCaptchaInput = false;
          return false;
        } else {
          countDown();
          state.tipText = "\u9A8C\u8BC1\u7801\u5DF2\u53D1\u9001\uFF0C\u6709\u6548\u671F5\u5206\u949F\u3002\u5982\u672A\u6536\u5230\uFF0C\u8BF7\u5C1D\u8BD5\u91CD\u65B0\u83B7\u53D6";
          state.isCaptchaInput = true;
          initCodeArrItemDefault();
          urlAxios.post({
            url: "jd",
            data: {
              cmd: "CONSOLE_M_MODELTEMPLATE_SEND_SMS",
              mobile: loginForm.phone,
              type: "reg"
            }
          }).then((res) => {
            if (res.code !== "undefined" && res.code === 0)
              ;
          }).catch((err) => {
          });
        }
      });
    };
    const countDown = () => {
      let count = 60;
      intervalTimer.value = window.setInterval(() => {
        if (count === 0) {
          window.clearInterval(intervalTimer.value);
          state.codeBtnText = "\u91CD\u65B0\u83B7\u53D6\u9A8C\u8BC1\u7801";
          state.disabledCodeBtn = false;
        } else {
          state.codeBtnText = `${count}\u79D2\u540E\u91CD\u65B0\u83B7\u53D6`;
          state.disabledCodeBtn = true;
          count--;
        }
      }, 1e3);
    };
    const userRegisterAgreement = () => {
      window.open("https://www.yijingcloud.com/static/privacy-user.html");
    };
    const handleClearPhone = () => {
      state.isCaptchaInput = false;
      state.codeBtnText = "\u83B7\u53D6\u9A8C\u8BC1\u7801";
      loginForm.captchaCode = "";
      state.codeInputArr = [];
      window.clearInterval(intervalTimer.value);
    };
    const handleWeChatLogin = () => {
      $this.$store.commit("publishModel/SET_COMPONENT_VAR", {
        loginWay: "weChat",
        isLoginRegister: false,
        isWeChatLogin: true,
        isBasicInfo: false,
        isConcernWeChat: false
      });
    };
    const resetData = () => {
      state.isCaptchaInput = false;
      state.tipText = "\u8BF7\u4F7F\u7528\u624B\u673A\u53F7\u767B\u5F55", state.codeBtnText = "\u83B7\u53D6\u9A8C\u8BC1\u7801";
      loginForm.captchaCode = "";
      state.codeInputArr = [];
      window.clearInterval(intervalTimer.value);
      $this.$refs.loginFormRef.resetFields();
      $this.$refs.loginFormRef.clearValidate();
    };
    return __spreadProps(__spreadValues({
      loginForm,
      loginRule,
      loginFormRef,
      intervalTimer,
      deletePhone,
      resetData,
      inputFocus
    }, toRefs(state)), {
      codeInputValue,
      handleGetCode,
      handleLoginRegister,
      userRegisterAgreement,
      handleClearPhone,
      handleWeChatLogin
    });
  }
};
const _withScopeId$5 = (n) => (pushScopeId("data-v-6a74183c"), n = n(), popScopeId(), n);
const _hoisted_1$7 = {
  class: "details-box",
  "element-loading-background": "rgba(255, 255, 255, 0.7)"
};
const _hoisted_2$6 = { class: "box-title" };
const _hoisted_3$6 = /* @__PURE__ */ _withScopeId$5(() => /* @__PURE__ */ createElementVNode("span", { style: { "display": "block" } }, "\u8D26\u53F7\u767B\u5F55", -1));
const _hoisted_4$6 = { style: { "display": "block" } };
const _hoisted_5$5 = { class: "box-main" };
const _hoisted_6$5 = { class: "phone-input" };
const _hoisted_7$5 = ["disabled", "onInput"];
const _hoisted_8$5 = /* @__PURE__ */ _withScopeId$5(() => /* @__PURE__ */ createElementVNode("div", { class: "code-input-seg" }, null, -1));
const _hoisted_9$5 = ["disabled", "onInput"];
const _hoisted_10$5 = { class: "code-validator-txt" };
const _hoisted_11$5 = /* @__PURE__ */ _withScopeId$5(() => /* @__PURE__ */ createElementVNode("span", null, "\u6CE8\u518C\u5373\u4EE3\u8868\u540C\u610F", -1));
const _hoisted_12$5 = /* @__PURE__ */ createTextVNode("\u300A\u7528\u6237\u6CE8\u518C\u534F\u8BAE\u300B");
const _hoisted_13$5 = { class: "box-footer" };
const _hoisted_14$4 = /* @__PURE__ */ _withScopeId$5(() => /* @__PURE__ */ createElementVNode("div", { class: "way" }, [
  /* @__PURE__ */ createElementVNode("span", { style: { "display": "inline-block" } }),
  /* @__PURE__ */ createElementVNode("span", { style: { "display": "inline-block" } }, "\u66F4\u591A\u767B\u5F55\u65B9\u5F0F"),
  /* @__PURE__ */ createElementVNode("span", { style: { "display": "inline-block" } })
], -1));
const _hoisted_15$3 = { class: "btn" };
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_input = resolveComponent("el-input");
  const _component_awsui_button = resolveComponent("awsui-button");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_form = resolveComponent("el-form");
  const _directive_loading = resolveDirective("loading");
  return withDirectives((openBlock(), createElementBlock("div", _hoisted_1$7, [
    createElementVNode("div", _hoisted_2$6, [
      _hoisted_3$6,
      createElementVNode("span", _hoisted_4$6, toDisplayString(_ctx.tipText), 1)
    ]),
    createElementVNode("div", _hoisted_5$5, [
      createVNode(_component_el_form, {
        ref: "loginFormRef",
        model: $setup.loginForm,
        rules: $setup.loginRule,
        onSubmit: _cache[5] || (_cache[5] = withModifiers(() => {
        }, ["prevent"]))
      }, {
        default: withCtx(() => [
          createVNode(_component_el_form_item, {
            style: { "margin-bottom": "0" },
            prop: "phone"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_6$5, [
                createVNode(_component_el_input, {
                  ref: "phoneInputRef",
                  modelValue: $setup.loginForm.phone,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.loginForm.phone = $event),
                  modelModifiers: { trim: true },
                  clearable: "",
                  onKeydown: _cache[1] || (_cache[1] = ($event) => $setup.deletePhone($event)),
                  onClear: $setup.handleClearPhone,
                  autofocus: true,
                  size: "default",
                  onInput: _cache[2] || (_cache[2] = () => {
                    $setup.loginForm.phone = $setup.loginForm.phone.replace(/[^\d]/g, "");
                    _ctx.showCodeBtn = true;
                  }),
                  placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7"
                }, null, 8, ["modelValue", "onClear"]),
                withDirectives(createVNode(_component_awsui_button, {
                  onClick: $setup.handleGetCode,
                  disabled: _ctx.disabledCodeBtn,
                  type: "text"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.codeBtnText), 1)
                  ]),
                  _: 1
                }, 8, ["onClick", "disabled"]), [
                  [vShow, _ctx.showCodeBtn]
                ])
              ])
            ]),
            _: 1
          }),
          _ctx.isCaptchaInput ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            class: "captcha-item"
          }, {
            default: withCtx(() => [
              createElementVNode("div", {
                class: normalizeClass(["code-box", _ctx.codeValidator.status === "error" ? "code-box-error" : ""])
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.codeArr.slice(0, 3), (item, i) => {
                  return openBlock(), createElementBlock("input", {
                    type: "tel",
                    key: i,
                    class: normalizeClass(["code-input", [{ "active": item.active, "disabled": item.disabled }]]),
                    ref_for: true,
                    ref: "code-input" + i,
                    disabled: item.disabled,
                    maxlength: "1",
                    onFocus: _cache[3] || (_cache[3] = ($event) => _ctx.mobileFocus = false),
                    onInput: ($event) => $setup.codeInputValue($event, i)
                  }, null, 42, _hoisted_7$5);
                }), 128)),
                _hoisted_8$5,
                (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.codeArr.slice(3, 6), (item, i) => {
                  return openBlock(), createElementBlock("input", {
                    type: "tel",
                    key: i,
                    class: normalizeClass(["code-input", [{ "active": item.active, "disabled": item.disabled }]]),
                    ref_for: true,
                    ref: "code-input" + (i + 3),
                    disabled: item.disabled,
                    maxlength: "1",
                    onFocus: _cache[4] || (_cache[4] = ($event) => _ctx.mobileFocus = false),
                    onInput: ($event) => $setup.codeInputValue($event, i + 3)
                  }, null, 42, _hoisted_9$5);
                }), 128))
              ], 2),
              createElementVNode("div", _hoisted_10$5, toDisplayString(_ctx.codeValidator.txt), 1)
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_el_form_item, { style: { "margin-bottom": "0" } }, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                class: "login-register",
                disabled: _ctx.disabledLoginRegister,
                onClick: $setup.handleLoginRegister,
                type: "primary"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.btnText), 1)
                ]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            _: 1
          }),
          _ctx.isShowAgreement ? (openBlock(), createBlock(_component_el_form_item, { key: 1 }, {
            default: withCtx(() => [
              _hoisted_11$5,
              createVNode(_component_awsui_button, {
                onClick: $setup.userRegisterAgreement,
                type: "text"
              }, {
                default: withCtx(() => [
                  _hoisted_12$5
                ]),
                _: 1
              }, 8, ["onClick"])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["model", "rules"])
    ]),
    createElementVNode("div", _hoisted_13$5, [
      _hoisted_14$4,
      createElementVNode("div", _hoisted_15$3, [
        createVNode(_component_awsui_button, {
          icon: "\uE781",
          onClick: $setup.handleWeChatLogin,
          circle: ""
        }, null, 8, ["onClick"])
      ])
    ])
  ])), [
    [_directive_loading, _ctx.loginLoading]
  ]);
}
var LoginRegister = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7], ["__scopeId", "data-v-6a74183c"]]);
const _sfc_main$6 = {
  name: "BasicInfo",
  props: {},
  components: {},
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    const urlAxios = appContext.config.globalProperties.awsuiaxios;
    let basicFormRef = ref(null);
    let intervalTimer = ref(null);
    let basicForm = reactive({
      userName: "",
      unitOrSchool: "",
      nickname: "",
      industry: "",
      position: "",
      phone: "",
      captchaCode: ""
    });
    const validPhone = (rule, value, callback) => {
      if (value) {
        let reg = /^1(3[0-9]|4[01456879]|5[0-35-9]|6[2567]|7[0-8]|8[0-9]|9[0-35-9])\d{8}$/;
        if (!reg.test(value)) {
          state.disabledCodeBtn = true;
        } else {
          state.disabledCodeBtn = false;
          callback();
        }
      } else {
        state.disabledCodeBtn = true;
        state.showCodeBtn = true;
      }
    };
    let basicRules = reactive({
      userName: [
        { required: true, message: "\u8BF7\u8F93\u5165\u60A8\u7684\u59D3\u540D", trigger: "blur" }
      ],
      unitOrSchool: [
        { required: true, message: "\u8BF7\u8F93\u5165\u60A8\u7684\u5355\u4F4D/\u5B66\u6821", trigger: "blur" }
      ],
      phone: [
        { validator: validPhone, trigger: ["blur", "change"] }
      ]
    });
    let state = reactive({
      basicLoading: false,
      tipText: "\u8BF7\u586B\u5199\u60A8\u7684\u57FA\u672C\u4FE1\u606F",
      disabledCodeBtn: true,
      codeBtnText: "\u83B7\u53D6\u9A8C\u8BC1\u7801",
      disabledNextStep: true,
      disabledStatus: true,
      showCodeBtn: false,
      codeArr: [],
      codeCurrenIndex: 0,
      mobileFocus: false,
      codeInputArr: [],
      codeValidator: {
        status: "",
        txt: ""
      },
      isCaptchaInput: false,
      industryOptions: [],
      scene: "",
      userId: ""
    });
    let loginWay = computed({
      get: () => {
        return $this.$store.state.publishModel.componentVar.loginWay;
      }
    });
    watch([() => basicForm.userName, () => basicForm.unitOrSchool], (newVal, oldVal) => {
      console.log(newVal, "\u65B0\u503C", "\u65E7\u503C", oldVal);
      if (newVal.every((item) => item !== "")) {
        state.disabledNextStep = false;
      } else {
        state.disabledNextStep = true;
      }
    });
    onBeforeMount(() => {
      state.basicLoading = true;
      setTimeout(() => {
        state.basicLoading = false;
      }, 300);
      state.scene = JSON.parse(sessionStorage.getItem("scene"));
      getIndustryData();
    });
    onMounted(() => {
      for (var i = 0; i < 6; i++) {
        state.codeArr.push({
          value: i,
          active: false,
          disabled: true
        });
      }
      document.addEventListener("keydown", (e) => {
        e = e ? e : event;
        if (e.keyCode === 8) {
          if (state.isCaptchaInput && !state.mobileFocus) {
            state.codeArr[state.codeCurrenIndex].active = true;
            state.codeArr[state.codeCurrenIndex].disabled = false;
            if (state.codeCurrenIndex !== state.codeArr.length - 1) {
              state.codeArr[state.codeCurrenIndex + 1].active = false;
              state.codeArr[state.codeCurrenIndex + 1].disabled = true;
            }
            nextTick(() => {
              $this.$refs["code-input" + state.codeCurrenIndex][0].value = "";
              $this.$refs["code-input" + state.codeCurrenIndex][0].focus();
              if (state.codeCurrenIndex > 0) {
                state.codeCurrenIndex--;
              } else {
                state.codeCurrenIndex = 0;
              }
            });
          }
        }
      });
      document.addEventListener("paste", (event2) => {
        if (state.isCaptchaInput && !state.mobileFocus) {
          state.codeInputArr = [];
          let text = (event2.clipboardData || window.clipboardData).getData("text");
          let arrtext = text.split("");
          if (arrtext.length === 6) {
            state.codeInputArr = arrtext;
            state.codeInputArr.forEach((item, i2) => {
              state.codeArr[i2].active = true;
              state.codeArr[i2].disabled = true;
              if (i2 === state.codeArr.length - 1) {
                state.codeArr[i2].active = true;
                state.codeArr[i2].disabled = false;
              }
              nextTick(() => {
                if (!Number.isNaN(parseInt(item))) {
                  $this.$refs["code-input" + i2][0].value = parseInt(item);
                  if (i2 === state.codeArr.length - 1) {
                    $this.$refs["code-input" + i2][0].focus();
                  }
                }
              });
            });
          }
        }
      });
    });
    const getIndustryData = () => {
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_APPSTORE_CONFIG_INFO"
        }
      }).then((res) => {
        if (res.code === 0) {
          state.industryOptions = res.data.industry;
          basicForm.nickname = res.data.user.userName;
          basicForm.userName = res.data.user.userName;
          basicForm.unitOrSchool = res.data.user.companyName;
        }
      }).catch((err) => {
        console.log(err, "\u83B7\u53D6\u884C\u4E1A\u4E0B\u62C9\u6570\u636E\u5931\u8D25");
      });
    };
    const handleGetCode = () => {
      basicFormRef.value.validate((valid) => {
        if (!valid) {
          state.isCaptchaInput = false;
          return false;
        } else {
          countDown();
          state.isCaptchaInput = true;
          initCodeArrItemDefault();
          urlAxios.post({
            url: "jd",
            data: {
              cmd: "CONSOLE_M_MODELTEMPLATE_SEND_SMS",
              mobile: basicForm.phone,
              type: "reg"
            }
          }).then((res) => {
            if (res.code !== "undefined" && res.code === 0) {
              console.log("\u83B7\u53D6\u9A8C\u8BC1\u7801\u4FE1\u606F\u5931\u8D25");
            }
          }).catch((err) => {
            console.log(err, "\u83B7\u53D6\u9A8C\u8BC1\u7801\u4FE1\u606F\u5931\u8D25");
          });
        }
      });
    };
    let countDown = () => {
      let count = 60;
      intervalTimer.value = window.setInterval(() => {
        if (count === 0) {
          window.clearInterval(intervalTimer.value);
          state.codeBtnText = "\u91CD\u65B0\u83B7\u53D6\u9A8C\u8BC1\u7801";
          state.disabledCodeBtn = false;
        } else {
          state.codeBtnText = `${count}\u79D2\u540E\u91CD\u65B0\u83B7\u53D6`;
          state.disabledCodeBtn = true;
          count--;
        }
      }, 1e3);
    };
    let handleAddUserInfo = () => {
      let userParams = {
        username: basicForm.userName,
        mobile: basicForm.phone || JSON.parse(sessionStorage.getItem("phone")),
        nickName: basicForm.nickname || basicForm.userName,
        industry: basicForm.industry,
        position: basicForm.position,
        employer: basicForm.unitOrSchool
      };
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_M_MODELTEMPLATE_ADD_USER",
          user: JSON.stringify(userParams),
          scene: JSON.parse(sessionStorage.getItem("scene"))
        }
      }).then((res) => {
        console.log(res, "\u6DFB\u52A0\u7528\u6237\u6210\u529F");
        if (res.code === 0) {
          $this.$store.commit("publishModel/SET_USER_INFO", res.data);
          $this.$store.commit("publishModel/SET_LOGIN_FLAG", 1);
          $this.$message({
            type: "success",
            message: "\u6CE8\u518C\u6210\u529F",
            customClass: "top-msg",
            showClose: true
          });
        } else {
          $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
          $this.$message({
            type: "error",
            message: res.msg,
            customClass: "top-msg",
            showClose: true
          });
        }
      }).catch((err) => {
        console.log(err, "\u6DFB\u52A0\u7528\u6237\u5931\u8D25");
      });
    };
    let codeInputValue = (e, index) => {
      e.target.value = e.target.value.replace(/[^\d]/g, "");
      if (e.target.value !== "") {
        state.codeValidator.status = "";
        state.codeValidator.txt = "";
        state.codeCurrenIndex = index;
        let indexOf = false;
        state.codeArr[index].active = true;
        state.codeArr[index].disabled = true;
        if (index !== state.codeArr.length - 1) {
          state.codeArr[index + 1].active = true;
          state.codeArr[index + 1].disabled = false;
          nextTick(() => {
            setTimeout(() => {
              $this.$refs["code-input" + (index + 1)][0].focus();
            }, 50);
          });
        }
        if (state.codeInputArr.length < 6) {
          if (state.codeInputArr.length > 0) {
            state.codeInputArr.forEach((_, i) => {
              if (i === index) {
                state.codeInputArr[i] = e.target.value;
                indexOf = true;
                return;
              }
            });
          }
          if (!indexOf) {
            state.codeInputArr.push(e.target.value);
          }
        }
        if (state.codeInputArr.length === 6) {
          state.codeInputArr.forEach((item, i) => {
            if (i === index) {
              e.target.value;
            }
          });
          basicForm.captchaCode = state.codeInputArr.join("");
          urlAxios.post({
            url: "jd",
            data: {
              cmd: "CONSOLE_M_MODELTEMPLATE_USER_LOGIN",
              code: basicForm.captchaCode,
              mobile: basicForm.phone
            }
          }).then((res) => {
            console.log(res, "\u6821\u9A8C\u9A8C\u8BC1\u7801");
            if (res.code === 0) {
              state.disabledStatus = true;
              setTimeout(() => {
                initCodeArrItemDefault("already");
              }, 300);
            } else if (res.code === -100) {
              state.disabledStatus = false;
            } else {
              if (res.code !== 30003) {
                $this.$message({
                  type: "error",
                  message: res.msg,
                  customClass: "top-msg",
                  showClose: true
                });
              }
              state.disabledStatus = true;
              setTimeout(() => {
                initCodeArrItemDefault("error");
              }, 300);
            }
          }).catch((err) => {
            state.disabledStatus = true;
            $this.$message({
              type: "error",
              message: err.msg,
              customClass: "top-msg",
              showClose: true
            });
          });
        }
      }
    };
    let initCodeArrItemDefault = (BooleanVal) => {
      state.codeInputArr = [];
      if (BooleanVal === "error") {
        state.codeValidator.status = "error";
        state.codeValidator.txt = "\u9A8C\u8BC1\u7801\u9519\u8BEF\uFF0C\u8BF7\u91CD\u65B0\u8F93\u5165";
      } else if (BooleanVal === "already") {
        state.codeValidator.status = "";
        state.codeValidator.txt = "\u8BE5\u624B\u673A\u53F7\u5DF2\u6CE8\u518C,\u8BF7\u91CD\u65B0\u8F93\u5165\u624B\u673A\u53F7";
      } else {
        state.codeValidator.status = "";
        state.codeValidator.txt = "";
      }
      state.codeArr.forEach((item, i) => {
        nextTick(() => {
          $this.$refs["code-input" + i][0].value = "";
        });
        item.active = false;
        item.disabled = true;
      });
      state.codeArr[0].active = true;
      state.codeArr[0].disabled = false;
      nextTick(() => {
        $this.$refs["code-input0"][0].focus();
      });
    };
    const handleNextStep = () => {
      if (loginWay.value === "weChat") {
        console.log("\u6DFB\u52A0\u7528\u6237\u8C22\u4FE1\u606F");
        handleAddUserInfo();
      } else if (loginWay.value === "phone") {
        sessionStorage.setItem("userParams", JSON.stringify({
          username: basicForm.userName,
          mobile: basicForm.phone || JSON.parse(sessionStorage.getItem("phone")),
          nickName: basicForm.nickname,
          industry: basicForm.industry,
          position: basicForm.position,
          employer: basicForm.unitOrSchool
        }));
        $this.$store.commit("publishModel/SET_COMPONENT_VAR", {
          loginWay: "phone",
          isBasicInfo: false,
          isConcernWeChat: true
        });
      }
    };
    const deletePhone = (ev) => {
      if (ev.keyCode === 8) {
        state.isCaptchaInput = false;
        state.codeBtnText = "\u83B7\u53D6\u9A8C\u8BC1\u7801";
        basicForm.captchaCode = "";
        state.codeInputArr = [];
        window.clearInterval(intervalTimer.value);
      }
    };
    const handleClearPhone = () => {
      state.isCaptchaInput = false;
      state.codeBtnText = "\u83B7\u53D6\u9A8C\u8BC1\u7801";
      basicForm.captchaCode = "";
      state.codeInputArr = [];
      window.clearInterval(intervalTimer.value);
    };
    const resetData = () => {
      state.isCaptchaInput = false;
      state.codeBtnText = "\u83B7\u53D6\u9A8C\u8BC1\u7801";
      basicForm.captchaCode = "";
      state.codeInputArr = [];
      window.clearInterval(intervalTimer.value);
      $this.$refs.basicFormRef.resetFields();
      $this.$refs.basicFormRef.clearValidate();
    };
    return __spreadProps(__spreadValues({
      basicFormRef,
      basicForm,
      basicRules,
      intervalTimer,
      resetData,
      loginWay
    }, toRefs(state)), {
      codeInputValue,
      handleAddUserInfo,
      handleNextStep,
      handleGetCode,
      handleClearPhone,
      deletePhone
    });
  }
};
const _withScopeId$4 = (n) => (pushScopeId("data-v-5352a36c"), n = n(), popScopeId(), n);
const _hoisted_1$6 = {
  class: "basic-info",
  "element-loading-background": "rgba(255, 255, 255, 0.7)"
};
const _hoisted_2$5 = { class: "basic-title" };
const _hoisted_3$5 = /* @__PURE__ */ _withScopeId$4(() => /* @__PURE__ */ createElementVNode("span", { style: { "display": "block" } }, "\u514D\u8D39\u5347\u7EA7\u4E3A\u4E2A\u4EBA\u5F00\u53D1\u8005", -1));
const _hoisted_4$5 = { style: { "display": "block" } };
const _hoisted_5$4 = { class: "basic-main" };
const _hoisted_6$4 = /* @__PURE__ */ _withScopeId$4(() => /* @__PURE__ */ createElementVNode("span", { class: "valid-icon" }, null, -1));
const _hoisted_7$4 = /* @__PURE__ */ _withScopeId$4(() => /* @__PURE__ */ createElementVNode("span", { class: "valid-icon" }, null, -1));
const _hoisted_8$4 = { class: "phone-input" };
const _hoisted_9$4 = /* @__PURE__ */ _withScopeId$4(() => /* @__PURE__ */ createElementVNode("span", { class: "valid-icon" }, null, -1));
const _hoisted_10$4 = ["disabled", "onInput"];
const _hoisted_11$4 = /* @__PURE__ */ _withScopeId$4(() => /* @__PURE__ */ createElementVNode("div", { class: "code-input-seg" }, null, -1));
const _hoisted_12$4 = ["disabled", "onInput"];
const _hoisted_13$4 = { class: "code-validator-txt" };
const _hoisted_14$3 = { class: "basic-footer" };
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_awsui_button = resolveComponent("awsui-button");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_button = resolveComponent("el-button");
  const _directive_loading = resolveDirective("loading");
  return withDirectives((openBlock(), createElementBlock("div", _hoisted_1$6, [
    createElementVNode("div", _hoisted_2$5, [
      _hoisted_3$5,
      createElementVNode("span", _hoisted_4$5, toDisplayString(_ctx.tipText), 1)
    ]),
    createElementVNode("div", _hoisted_5$4, [
      createVNode(_component_el_form, {
        class: "basic-form",
        ref: "basicFormRef",
        model: $setup.basicForm,
        rules: $setup.basicRules,
        onSubmit: _cache[10] || (_cache[10] = withModifiers(() => {
        }, ["prevent"])),
        size: "default"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_form_item, {
            class: "username-item",
            label: "",
            prop: "userName"
          }, {
            default: withCtx(() => [
              _hoisted_6$4,
              createVNode(_component_el_input, {
                modelValue: $setup.basicForm.userName,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.basicForm.userName = $event),
                modelModifiers: { trim: true },
                clearable: "",
                placeholder: "\u59D3\u540D"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, {
            class: "unitOrSchool-item",
            label: "",
            prop: "unitOrSchool"
          }, {
            default: withCtx(() => [
              _hoisted_7$4,
              createVNode(_component_el_input, {
                modelValue: $setup.basicForm.unitOrSchool,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.basicForm.unitOrSchool = $event),
                modelModifiers: { trim: true },
                clearable: "",
                placeholder: "\u5355\u4F4D/\u5B66\u6821"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { prop: "nickname" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: $setup.basicForm.nickname,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.basicForm.nickname = $event),
                modelModifiers: { trim: true },
                clearable: "",
                placeholder: "\u6635\u79F0"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, null, {
            default: withCtx(() => [
              createVNode(_component_el_select, {
                modelValue: $setup.basicForm.industry,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.basicForm.industry = $event),
                clearable: "",
                placeholder: "\u8BF7\u9009\u62E9\u884C\u4E1A",
                style: { "width": "100%" }
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.industryOptions, (item, index) => {
                    return openBlock(), createBlock(_component_el_option, {
                      key: index,
                      label: item.NAME,
                      value: item.ITEMNO
                    }, null, 8, ["label", "value"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { prop: "position" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: $setup.basicForm.position,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.basicForm.position = $event),
                modelModifiers: { trim: true },
                clearable: "",
                placeholder: "\u804C\u52A1"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          $setup.loginWay === "weChat" ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            class: "phone-form-item",
            style: { "margin-bottom": "0" },
            prop: "phone"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_8$4, [
                _hoisted_9$4,
                createVNode(_component_el_input, {
                  modelValue: $setup.basicForm.phone,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.basicForm.phone = $event),
                  modelModifiers: { trim: true },
                  clearable: "",
                  onKeydown: _cache[6] || (_cache[6] = ($event) => $setup.deletePhone($event)),
                  onClear: $setup.handleClearPhone,
                  size: "default",
                  onInput: _cache[7] || (_cache[7] = () => {
                    $setup.basicForm.phone = $setup.basicForm.phone.replace(/[^\d]/g, "");
                    _ctx.showCodeBtn = true;
                  }),
                  placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7"
                }, null, 8, ["modelValue", "onClear"]),
                withDirectives(createVNode(_component_awsui_button, {
                  onClick: $setup.handleGetCode,
                  disabled: _ctx.disabledCodeBtn,
                  type: "text"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.codeBtnText), 1)
                  ]),
                  _: 1
                }, 8, ["onClick", "disabled"]), [
                  [vShow, _ctx.showCodeBtn]
                ])
              ])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          _ctx.isCaptchaInput ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            class: "captcha-item",
            style: { "margin-bottom": "0" }
          }, {
            default: withCtx(() => [
              createElementVNode("div", {
                class: normalizeClass(["code-box", _ctx.codeValidator.status === "error" ? "code-box-error" : ""])
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.codeArr.slice(0, 3), (item, i) => {
                  return openBlock(), createElementBlock("input", {
                    type: "tel",
                    key: i,
                    class: normalizeClass(["code-input", [{ "active": item.active, "disabled": item.disabled }]]),
                    ref_for: true,
                    ref: "code-input" + i,
                    disabled: item.disabled,
                    maxlength: "1",
                    onFocus: _cache[8] || (_cache[8] = ($event) => _ctx.mobileFocus = false),
                    onInput: ($event) => $setup.codeInputValue($event, i)
                  }, null, 42, _hoisted_10$4);
                }), 128)),
                _hoisted_11$4,
                (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.codeArr.slice(3, 6), (item, i) => {
                  return openBlock(), createElementBlock("input", {
                    type: "tel",
                    key: i,
                    class: normalizeClass(["code-input", [{ "active": item.active, "disabled": item.disabled }]]),
                    ref_for: true,
                    ref: "code-input" + (i + 3),
                    disabled: item.disabled,
                    maxlength: "1",
                    onFocus: _cache[9] || (_cache[9] = ($event) => _ctx.mobileFocus = false),
                    onInput: ($event) => $setup.codeInputValue($event, i + 3)
                  }, null, 42, _hoisted_12$4);
                }), 128))
              ], 2),
              createElementVNode("div", _hoisted_13$4, toDisplayString(_ctx.codeValidator.txt), 1)
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["model", "rules"])
    ]),
    createElementVNode("div", _hoisted_14$3, [
      createVNode(_component_el_button, {
        class: "next-step",
        disabled: $setup.loginWay === "weChat" ? _ctx.disabledStatus : _ctx.disabledNextStep,
        onClick: $setup.handleNextStep,
        type: "primary"
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString($setup.loginWay === "weChat" ? "\u5B8C\u6210" : "\u4E0B\u4E00\u6B65 \uFF081/2\uFF09"), 1)
        ]),
        _: 1
      }, 8, ["disabled", "onClick"])
    ])
  ])), [
    [_directive_loading, _ctx.basicLoading]
  ]);
}
var BasicInfo = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6], ["__scopeId", "data-v-5352a36c"]]);
const _sfc_main$5 = {
  name: "BasicInfo",
  props: {},
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    const urlAxios = appContext.config.globalProperties.awsuiaxios;
    let weChatInfo = reactive({
      expire_seconds: 604800,
      scene: "",
      ticket: "",
      url: "",
      source: "yijingcloud"
    });
    let state = reactive({
      concernLoading: false,
      tipText1: "\u5FAE\u4FE1\u626B\u7801\u5173\u6CE8\u6613\u9CB8\u4E91\u516C\u4F17\u53F7",
      tipText2: "\u5FEB\u901F\u83B7\u5F97\u5BA1\u6838\u7ED3\u679C",
      disabledCodeBtn: true,
      tipText: "\u8BF7\u5173\u6CE8\u6613\u9CB8\u4E91\u5FAE\u4FE1\u516C\u4F17\u53F7",
      qrCodeUrl: "",
      isShowMask: false,
      isShowRefresh: true,
      isConcern: false,
      timer: null
    });
    onBeforeMount(() => {
      state.concernLoading = true;
      getQrCode();
      setTimeout(() => {
        state.concernLoading = false;
      }, 300);
    });
    const handelComplete = () => {
      handleAddUserInfo();
    };
    const getQrCode = () => {
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_M_MODELTEMPLATE_GETQRCODE"
        }
      }).then((res) => {
        if (res.code !== "undefined" && res.code === 0) {
          weChatInfo = res.data;
          if (res.data.source === "aws") {
            state.tipText1 = "\u5FAE\u4FE1\u626B\u7801\u5173\u6CE8AWS PaaS\u516C\u4F17\u53F7";
            state.tipText = "\u8BF7\u5173\u6CE8AWS PaaS\u5FAE\u4FE1\u516C\u4F17\u53F7";
          } else {
            state.tipText1 = "\u5FAE\u4FE1\u626B\u7801\u5173\u6CE8\u6613\u9CB8\u4E91\u516C\u4F17\u53F7";
            state.tipText = "\u8BF7\u5173\u6CE8\u6613\u9CB8\u4E91\u5FAE\u4FE1\u516C\u4F17\u53F7";
          }
          sessionStorage.setItem("scene", JSON.stringify(weChatInfo.scene));
          state.qrCodeUrl = `https://mp.weixin.qq.com/cgi-bin/showqrcode?ticket=${weChatInfo.ticket}`;
          state.timer = window.setInterval(() => {
            handelScanCode(res.data.scene);
          }, 1500);
        }
      });
    };
    let handleAddUserInfo = () => {
      state.concernLoading = true;
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_M_MODELTEMPLATE_ADD_USER",
          user: sessionStorage.getItem("userParams"),
          scene: JSON.parse(sessionStorage.getItem("scene"))
        }
      }).then((res) => {
        console.log(res, "\u6DFB\u52A0\u7528\u6237\u6210\u529F");
        if (res.code === 0) {
          setTimeout(() => {
            state.concernLoading = false;
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 1);
            $this.$store.commit("publishModel/SET_USER_INFO", res.data);
            $this.$message({
              type: "success",
              message: "\u6CE8\u518C\u6210\u529F",
              customClass: "top-msg",
              showClose: true
            });
          }, 500);
        } else {
          setTimeout(() => {
            state.concernLoading = false;
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
            $this.$message({
              type: "error",
              message: res.msg,
              customClass: "top-msg",
              showClose: true
            });
          }, 500);
        }
      }).catch((err) => {
        console.log(err, "\u6DFB\u52A0\u7528\u6237\u5931\u8D25");
      });
    };
    const handelScanCode = (scene) => {
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_M_MODELTEMPLATE_SCAN",
          scene
        }
      }).then((res) => {
        switch (res.code) {
          case 20001:
            state.isShowMask = true;
            state.isConcern = false;
            state.isShowRefresh = true;
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
            break;
          case -100:
            window.clearInterval(state.timer);
            state.disabledCodeBtn = false;
            state.isConcern = true;
            state.isShowRefresh = false;
            state.tipText1 = "\u5173\u6CE8\u6210\u529F";
            state.tipText2 = "\u5BA1\u6838\u7ED3\u679C\u8BF7\u67E5\u770B\u5FAE\u4FE1\u516C\u4F17\u53F7";
            break;
          case 0:
            window.clearInterval(state.timer);
            state.disabledCodeBtn = true;
            state.isShowRefresh = true;
            state.isConcern = false;
            state.tipText2 = "\u8BE5\u5FAE\u4FE1\u53F7\u5DF2\u7ED1\u5B9A\u5176\u4ED6\u8D26\u53F7,\u8BF7\u91CD\u65B0\u626B\u7801";
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
            console.log("\u626B\u63CF\u4E8C\u7EF4\u7801,\u767B\u5F55\u7528\u6237\u4FE1\u606F");
            break;
        }
      }).catch((err) => {
        console.log(err, "\u626B\u63CF\u4E8C\u7EF4\u7801\u5931\u8D25");
      });
    };
    const handleRefreshCode = () => {
      clearInterval(state.timer);
      state.isShowMask = false;
      getQrCode();
    };
    const resetData = () => {
      window.clearInterval(state.timer);
      state.tipText1 = "\u5FAE\u4FE1\u626B\u7801\u5173\u6CE8\u6613\u9CB8\u4E91\u516C\u4F17\u53F7";
      state.tipText2 = "\u5FEB\u901F\u83B7\u5F97\u5BA1\u6838\u7ED3\u679C";
      state.disabledCodeBtn = true;
      state.tipText = "\u8BF7\u5173\u6CE8\u6613\u9CB8\u4E91\u5FAE\u4FE1\u516C\u4F17\u53F7";
      state.qrCodeUrl = "";
      state.isShowMask = false;
      state.isShowRefresh = true;
      state.isConcern = false;
    };
    return __spreadProps(__spreadValues({}, toRefs(state)), {
      resetData,
      handleAddUserInfo,
      handelComplete,
      handelScanCode,
      handleRefreshCode
    });
  }
};
const _withScopeId$3 = (n) => (pushScopeId("data-v-c629e018"), n = n(), popScopeId(), n);
const _hoisted_1$5 = {
  class: "concern-weChat",
  "element-loading-background": "rgba(255, 255, 255, 0.7)"
};
const _hoisted_2$4 = { class: "weChat-title" };
const _hoisted_3$4 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createElementVNode("span", { style: { "display": "block" } }, "\u514D\u8D39\u5347\u7EA7\u4E3A\u4E2A\u4EBA\u5F00\u53D1\u8005", -1));
const _hoisted_4$4 = { style: { "display": "block" } };
const _hoisted_5$3 = { class: "weChat-main" };
const _hoisted_6$3 = { class: "qr-only-code" };
const _hoisted_7$3 = { class: "qr-code-img" };
const _hoisted_8$3 = {
  key: 0,
  class: "mask"
};
const _hoisted_9$3 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createElementVNode("span", null, [
  /* @__PURE__ */ createTextVNode("\u60A8\u7684\u4E8C\u7EF4\u7801\u5DF2\u5931\u6548\uFF0C"),
  /* @__PURE__ */ createElementVNode("br"),
  /* @__PURE__ */ createTextVNode("\u8BF7\u70B9\u51FB\u4E0B\u65B9\u5237\u65B0\u6309\u94AE")
], -1));
const _hoisted_10$3 = [
  _hoisted_9$3
];
const _hoisted_11$3 = ["src"];
const _hoisted_12$3 = { class: "tip-content" };
const _hoisted_13$3 = {
  key: 0,
  class: "awsui-iconfont",
  style: { "margin-right": "6px", "color": "#73C51C" }
};
const _hoisted_14$2 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createElementVNode("i", { class: "awsui-iconfont" }, "\uE677", -1));
const _hoisted_15$2 = /* @__PURE__ */ createTextVNode("\u5237\u65B0");
const _hoisted_16$2 = { class: "tipText2" };
const _hoisted_17$2 = { class: "weChat-footer" };
const _hoisted_18$2 = /* @__PURE__ */ createTextVNode("\u5B8C\u6210");
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_awsui_button = resolveComponent("awsui-button");
  const _component_el_button = resolveComponent("el-button");
  const _directive_loading = resolveDirective("loading");
  return withDirectives((openBlock(), createElementBlock("div", _hoisted_1$5, [
    createElementVNode("div", _hoisted_2$4, [
      _hoisted_3$4,
      createElementVNode("span", _hoisted_4$4, toDisplayString(_ctx.tipText), 1)
    ]),
    createElementVNode("div", _hoisted_5$3, [
      createElementVNode("div", _hoisted_6$3, [
        createElementVNode("div", _hoisted_7$3, [
          _ctx.isShowMask ? (openBlock(), createElementBlock("div", _hoisted_8$3, _hoisted_10$3)) : createCommentVNode("", true),
          _ctx.qrCodeUrl ? (openBlock(), createElementBlock("img", {
            key: 1,
            src: _ctx.qrCodeUrl
          }, null, 8, _hoisted_11$3)) : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_12$3, [
          createElementVNode("span", {
            class: normalizeClass(["tipText1", { "concern-success": _ctx.isConcern }])
          }, [
            _ctx.isConcern ? (openBlock(), createElementBlock("i", _hoisted_13$3, "\uEA71")) : createCommentVNode("", true),
            createTextVNode(toDisplayString(_ctx.tipText1) + " ", 1),
            _ctx.isShowRefresh ? (openBlock(), createBlock(_component_awsui_button, {
              key: 1,
              onClick: $setup.handleRefreshCode,
              style: { "font-size": "14px" },
              type: "text"
            }, {
              default: withCtx(() => [
                _hoisted_14$2,
                _hoisted_15$2
              ]),
              _: 1
            }, 8, ["onClick"])) : createCommentVNode("", true)
          ], 2),
          createElementVNode("span", _hoisted_16$2, toDisplayString(_ctx.tipText2), 1)
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_17$2, [
      createVNode(_component_el_button, {
        class: "complete-btn",
        disabled: _ctx.disabledCodeBtn,
        onClick: $setup.handelComplete,
        type: "primary"
      }, {
        default: withCtx(() => [
          _hoisted_18$2
        ]),
        _: 1
      }, 8, ["disabled", "onClick"])
    ])
  ])), [
    [_directive_loading, _ctx.concernLoading]
  ]);
}
var ConcernWeChat = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5], ["__scopeId", "data-v-c629e018"]]);
const _sfc_main$4 = {
  name: "BasicInfo",
  props: {},
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    const urlAxios = appContext.config.globalProperties.awsuiaxios;
    let state = reactive({
      weChatLoading: false,
      disabledCodeBtn: true,
      titleTipText: "\u8BF7\u4F7F\u7528\u5FAE\u4FE1\u626B\u7801\u767B\u5F55",
      qrCodeUrl: "",
      isShowMask: false,
      timer: null
    });
    let weChatInfo = reactive({
      expire_seconds: 604800,
      scene: "",
      source: "yijingcloud",
      ticket: "",
      url: ""
    });
    onBeforeMount(() => {
      state.weChatLoading = true;
      setTimeout(() => {
        state.weChatLoading = false;
      }, 300);
      getQrCode();
    });
    const getQrCode = () => {
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_M_MODELTEMPLATE_GETQRCODE"
        }
      }).then((res) => {
        if (res.code !== "undefined" && res.code === 0) {
          weChatInfo = res.data;
          sessionStorage.setItem("scene", JSON.stringify(weChatInfo.scene));
          state.qrCodeUrl = `https://mp.weixin.qq.com/cgi-bin/showqrcode?ticket=${weChatInfo.ticket}`;
          state.timer = window.setInterval(() => {
            handelScanCode(res.data.scene);
          }, 1500);
        }
      }).catch((err) => {
        console.log(err);
      });
    };
    const handelScanCode = (scene) => {
      urlAxios.post({
        url: "jd",
        data: {
          cmd: "CONSOLE_M_MODELTEMPLATE_SCAN",
          scene
        }
      }).then((res) => {
        if (res.code !== "undefined" && res.code === 0) {
          console.log(res, "\u626B\u63CF\u4E8C\u7EF4\u7801");
        }
        switch (res.code) {
          case 20001:
            state.isShowMask = true;
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
            break;
          case -100:
            window.clearInterval(state.timer);
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
            $this.$store.commit("publishModel/SET_COMPONENT_VAR", {
              loginWay: "weChat",
              isLoginRegister: false,
              isBasicInfo: true,
              isConcernWeChat: false,
              isWeChatLogin: false
            });
            break;
          case 0:
            window.clearInterval(state.timer);
            $this.$store.commit("publishModel/SET_LOGIN_FLAG", 1);
            $this.$store.commit("publishModel/SET_USER_INFO", res.data);
            console.log("\u626B\u63CF\u4E8C\u7EF4\u7801,\u767B\u5F55\u7528\u6237\u4FE1\u606F");
            break;
        }
      }).catch((err) => {
        console.log(err, "\u626B\u63CF\u4E8C\u7EF4\u7801\u5931\u8D25");
      });
    };
    const handlePhoneLogin = () => {
      window.clearInterval(state.timer);
      $this.$store.commit("publishModel/SET_COMPONENT_VAR", {
        loginWay: "phone",
        isLoginRegister: true,
        isWeChatLogin: false
      });
    };
    const handleRefreshCode = () => {
      clearInterval(state.timer);
      state.isShowMask = false;
      getQrCode();
    };
    const resetData = () => {
      window.clearInterval(state.timer);
      state.titleTipText = "\u8BF7\u4F7F\u7528\u5FAE\u4FE1\u626B\u7801\u767B\u5F55";
      weChatInfo.source = "yijingcloud";
    };
    return __spreadProps(__spreadValues({}, toRefs(state)), {
      weChatInfo,
      handelScanCode,
      handleRefreshCode,
      handlePhoneLogin,
      resetData
    });
  }
};
const _withScopeId$2 = (n) => (pushScopeId("data-v-7b173e41"), n = n(), popScopeId(), n);
const _hoisted_1$4 = {
  class: "weChat-login",
  "element-loading-background": "rgba(255, 255, 255, 0.7)"
};
const _hoisted_2$3 = { class: "weChat-title" };
const _hoisted_3$3 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createElementVNode("span", { style: { "display": "block" } }, "\u5FAE\u4FE1\u767B\u5F55", -1));
const _hoisted_4$3 = { style: { "display": "block" } };
const _hoisted_5$2 = { class: "weChat-main" };
const _hoisted_6$2 = { class: "qr-only-code" };
const _hoisted_7$2 = { class: "qr-code-img" };
const _hoisted_8$2 = {
  key: 0,
  class: "mask"
};
const _hoisted_9$2 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createElementVNode("span", null, [
  /* @__PURE__ */ createTextVNode("\u60A8\u7684\u4E8C\u7EF4\u7801\u5DF2\u5931\u6548\uFF0C"),
  /* @__PURE__ */ createElementVNode("br"),
  /* @__PURE__ */ createTextVNode("\u8BF7\u70B9\u51FB\u4E0B\u65B9\u5237\u65B0\u6309\u94AE")
], -1));
const _hoisted_10$2 = [
  _hoisted_9$2
];
const _hoisted_11$2 = ["src"];
const _hoisted_12$2 = { class: "tip-content" };
const _hoisted_13$2 = { class: "contentTipText1" };
const _hoisted_14$1 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createElementVNode("i", { class: "awsui-iconfont" }, "\uE677", -1));
const _hoisted_15$1 = /* @__PURE__ */ createTextVNode("\u5237\u65B0");
const _hoisted_16$1 = { class: "contentTipText2" };
const _hoisted_17$1 = { class: "weChat-footer" };
const _hoisted_18$1 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createElementVNode("div", { class: "way" }, [
  /* @__PURE__ */ createElementVNode("span", { style: { "display": "inline-block" } }),
  /* @__PURE__ */ createElementVNode("span", { style: { "display": "inline-block" } }, "\u66F4\u591A\u767B\u5F55\u65B9\u5F0F"),
  /* @__PURE__ */ createElementVNode("span", { style: { "display": "inline-block" } })
], -1));
const _hoisted_19$1 = { class: "btn" };
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_awsui_button = resolveComponent("awsui-button");
  const _directive_loading = resolveDirective("loading");
  return withDirectives((openBlock(), createElementBlock("div", _hoisted_1$4, [
    createElementVNode("div", _hoisted_2$3, [
      _hoisted_3$3,
      createElementVNode("span", _hoisted_4$3, toDisplayString(_ctx.titleTipText), 1)
    ]),
    createElementVNode("div", _hoisted_5$2, [
      createElementVNode("div", _hoisted_6$2, [
        createElementVNode("div", _hoisted_7$2, [
          _ctx.isShowMask ? (openBlock(), createElementBlock("div", _hoisted_8$2, _hoisted_10$2)) : createCommentVNode("", true),
          _ctx.qrCodeUrl ? (openBlock(), createElementBlock("img", {
            key: 1,
            src: _ctx.qrCodeUrl
          }, null, 8, _hoisted_11$2)) : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_12$2, [
          createElementVNode("span", _hoisted_13$2, [
            createVNode(_component_awsui_button, {
              onClick: $setup.handleRefreshCode,
              style: { "font-size": "14px" },
              type: "text"
            }, {
              default: withCtx(() => [
                _hoisted_14$1,
                _hoisted_15$1
              ]),
              _: 1
            }, 8, ["onClick"])
          ]),
          createElementVNode("span", _hoisted_16$1, toDisplayString(`\u5FAE\u4FE1\u626B\u7801\u5173\u6CE8${$setup.weChatInfo.source === "aws" ? "AWS PaaS" : "\u6613\u9CB8\u4E91"}\u516C\u4F17\u53F7\u8FDB\u884C\u767B\u5F55`), 1)
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_17$1, [
      _hoisted_18$1,
      createElementVNode("div", _hoisted_19$1, [
        createVNode(_component_awsui_button, {
          onClick: $setup.handlePhoneLogin,
          icon: "\uE644",
          circle: ""
        }, null, 8, ["onClick"])
      ])
    ])
  ])), [
    [_directive_loading, _ctx.weChatLoading]
  ]);
}
var WeChatLogin = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-7b173e41"]]);
var _imports_0 = "data:image/png;base64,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";
const _sfc_main$3 = {
  name: "LoginDialog",
  emits: ["update-visible", "change-login-status"],
  props: {
    visibleDialog: {
      type: Boolean
    }
  },
  components: {
    LoginRegister,
    BasicInfo,
    ConcernWeChat,
    WeChatLogin
  },
  setup(prop2, context) {
    const { proxy: $this } = getCurrentInstance();
    const newVisible = ref(false);
    let componentState = computed({
      get: () => {
        return $this.$store.state.publishModel.componentVar;
      }
    });
    const handleOpen = () => {
      console.log("\u6253\u5F00");
      $this.$store.commit("publishModel/SET_LOGIN_FLAG", 0);
      !!$this.$refs.loginRegisterRef && $this.$refs.loginRegisterRef.inputFocus();
    };
    const handleClose = () => {
      console.log("\u5173\u95ED\u5F39\u5C42");
      !!$this.$refs.loginRegisterRef && $this.$refs.loginRegisterRef.resetData();
      !!$this.$refs.basicInfoRef && $this.$refs.basicInfoRef.resetData();
      !!$this.$refs.concernWeChatRef && $this.$refs.concernWeChatRef.resetData();
      !!$this.$refs.weChatLoginRef && $this.$refs.weChatLoginRef.resetData();
      $this.$store.commit("publishModel/SET_COMPONENT_VAR", {
        loginWay: "phone",
        isLoginRegister: true,
        isBasicInfo: false,
        isConcernWeChat: false,
        isWeChatLogin: false
      });
    };
    return {
      newVisible,
      componentState,
      handleOpen,
      handleClose
    };
  }
};
const _withScopeId$1 = (n) => (pushScopeId("data-v-5d9a9f9a"), n = n(), popScopeId(), n);
const _hoisted_1$3 = { class: "container" };
const _hoisted_2$2 = /* @__PURE__ */ _withScopeId$1(() => /* @__PURE__ */ createElementVNode("div", { class: "left-bgc" }, [
  /* @__PURE__ */ createElementVNode("div", { class: "tip-text" }, [
    /* @__PURE__ */ createElementVNode("span", null, "\u4EBA\u4EBA"),
    /* @__PURE__ */ createElementVNode("span", null, "\u90FD\u662F\u5F00\u53D1\u8005")
  ]),
  /* @__PURE__ */ createElementVNode("div", { class: "bgc-img" }, [
    /* @__PURE__ */ createElementVNode("img", {
      src: _imports_0,
      alt: ""
    })
  ])
], -1));
const _hoisted_3$2 = { class: "right-content" };
const _hoisted_4$2 = /* @__PURE__ */ _withScopeId$1(() => /* @__PURE__ */ createElementVNode("div", { class: "footer-text" }, [
  /* @__PURE__ */ createElementVNode("span", null, "\xA9 2022 \u708E\u9EC4\u76C8\u52A8 \u6280\u672F\u54A8\u8BE2400 609 6909\uFF0C\u5E94\u7528\u53D1\u5E03\u5BA1\u6838\u54A8\u8BE2010-62962343-690")
], -1));
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_LoginRegister = resolveComponent("LoginRegister");
  const _component_BasicInfo = resolveComponent("BasicInfo");
  const _component_ConcernWeChat = resolveComponent("ConcernWeChat");
  const _component_WeChatLogin = resolveComponent("WeChatLogin");
  const _component_awsui_dialog = resolveComponent("awsui-dialog");
  return openBlock(), createBlock(_component_awsui_dialog, {
    class: "login-dialog",
    ref: "loginDialog",
    onOpened: $setup.handleOpen,
    onClose: $setup.handleClose,
    modelValue: $setup.newVisible,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.newVisible = $event),
    "destroy-on-close": true,
    "show-close": true,
    width: "80%"
  }, {
    default: withCtx(() => [
      createElementVNode("div", _hoisted_1$3, [
        _hoisted_2$2,
        createElementVNode("div", _hoisted_3$2, [
          $setup.componentState.isLoginRegister ? (openBlock(), createBlock(_component_LoginRegister, {
            key: 0,
            ref: "loginRegisterRef"
          }, null, 512)) : createCommentVNode("", true),
          $setup.componentState.isBasicInfo ? (openBlock(), createBlock(_component_BasicInfo, {
            key: 1,
            ref: "basicInfoRef"
          }, null, 512)) : createCommentVNode("", true),
          $setup.componentState.isConcernWeChat ? (openBlock(), createBlock(_component_ConcernWeChat, {
            key: 2,
            ref: "concernWeChatRef"
          }, null, 512)) : createCommentVNode("", true),
          $setup.componentState.isWeChatLogin ? (openBlock(), createBlock(_component_WeChatLogin, {
            key: 3,
            ref: "weChatLoginRef"
          }, null, 512)) : createCommentVNode("", true),
          _hoisted_4$2
        ])
      ])
    ]),
    _: 1
  }, 8, ["onOpened", "onClose", "modelValue"]);
}
var LoginDialog = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-5d9a9f9a"]]);
var axios$2 = { exports: {} };
var bind$2 = function bind(fn, thisArg) {
  return function wrap() {
    var args = new Array(arguments.length);
    for (var i = 0; i < args.length; i++) {
      args[i] = arguments[i];
    }
    return fn.apply(thisArg, args);
  };
};
var bind$1 = bind$2;
var toString = Object.prototype.toString;
function isArray(val) {
  return toString.call(val) === "[object Array]";
}
function isUndefined(val) {
  return typeof val === "undefined";
}
function isBuffer(val) {
  return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && typeof val.constructor.isBuffer === "function" && val.constructor.isBuffer(val);
}
function isArrayBuffer(val) {
  return toString.call(val) === "[object ArrayBuffer]";
}
function isFormData(val) {
  return typeof FormData !== "undefined" && val instanceof FormData;
}
function isArrayBufferView(val) {
  var result;
  if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
    result = ArrayBuffer.isView(val);
  } else {
    result = val && val.buffer && val.buffer instanceof ArrayBuffer;
  }
  return result;
}
function isString(val) {
  return typeof val === "string";
}
function isNumber(val) {
  return typeof val === "number";
}
function isObject(val) {
  return val !== null && typeof val === "object";
}
function isPlainObject(val) {
  if (toString.call(val) !== "[object Object]") {
    return false;
  }
  var prototype = Object.getPrototypeOf(val);
  return prototype === null || prototype === Object.prototype;
}
function isDate(val) {
  return toString.call(val) === "[object Date]";
}
function isFile(val) {
  return toString.call(val) === "[object File]";
}
function isBlob(val) {
  return toString.call(val) === "[object Blob]";
}
function isFunction(val) {
  return toString.call(val) === "[object Function]";
}
function isStream(val) {
  return isObject(val) && isFunction(val.pipe);
}
function isURLSearchParams(val) {
  return typeof URLSearchParams !== "undefined" && val instanceof URLSearchParams;
}
function trim(str) {
  return str.trim ? str.trim() : str.replace(/^\s+|\s+$/g, "");
}
function isStandardBrowserEnv() {
  if (typeof navigator !== "undefined" && (navigator.product === "ReactNative" || navigator.product === "NativeScript" || navigator.product === "NS")) {
    return false;
  }
  return typeof window !== "undefined" && typeof document !== "undefined";
}
function forEach(obj, fn) {
  if (obj === null || typeof obj === "undefined") {
    return;
  }
  if (typeof obj !== "object") {
    obj = [obj];
  }
  if (isArray(obj)) {
    for (var i = 0, l = obj.length; i < l; i++) {
      fn.call(null, obj[i], i, obj);
    }
  } else {
    for (var key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        fn.call(null, obj[key], key, obj);
      }
    }
  }
}
function merge() {
  var result = {};
  function assignValue(val, key) {
    if (isPlainObject(result[key]) && isPlainObject(val)) {
      result[key] = merge(result[key], val);
    } else if (isPlainObject(val)) {
      result[key] = merge({}, val);
    } else if (isArray(val)) {
      result[key] = val.slice();
    } else {
      result[key] = val;
    }
  }
  for (var i = 0, l = arguments.length; i < l; i++) {
    forEach(arguments[i], assignValue);
  }
  return result;
}
function extend(a, b, thisArg) {
  forEach(b, function assignValue(val, key) {
    if (thisArg && typeof val === "function") {
      a[key] = bind$1(val, thisArg);
    } else {
      a[key] = val;
    }
  });
  return a;
}
function stripBOM(content) {
  if (content.charCodeAt(0) === 65279) {
    content = content.slice(1);
  }
  return content;
}
var utils$d = {
  isArray,
  isArrayBuffer,
  isBuffer,
  isFormData,
  isArrayBufferView,
  isString,
  isNumber,
  isObject,
  isPlainObject,
  isUndefined,
  isDate,
  isFile,
  isBlob,
  isFunction,
  isStream,
  isURLSearchParams,
  isStandardBrowserEnv,
  forEach,
  merge,
  extend,
  trim,
  stripBOM
};
var utils$c = utils$d;
function encode(val) {
  return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
var buildURL$2 = function buildURL(url, params, paramsSerializer) {
  if (!params) {
    return url;
  }
  var serializedParams;
  if (paramsSerializer) {
    serializedParams = paramsSerializer(params);
  } else if (utils$c.isURLSearchParams(params)) {
    serializedParams = params.toString();
  } else {
    var parts = [];
    utils$c.forEach(params, function serialize(val, key) {
      if (val === null || typeof val === "undefined") {
        return;
      }
      if (utils$c.isArray(val)) {
        key = key + "[]";
      } else {
        val = [val];
      }
      utils$c.forEach(val, function parseValue(v) {
        if (utils$c.isDate(v)) {
          v = v.toISOString();
        } else if (utils$c.isObject(v)) {
          v = JSON.stringify(v);
        }
        parts.push(encode(key) + "=" + encode(v));
      });
    });
    serializedParams = parts.join("&");
  }
  if (serializedParams) {
    var hashmarkIndex = url.indexOf("#");
    if (hashmarkIndex !== -1) {
      url = url.slice(0, hashmarkIndex);
    }
    url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
  }
  return url;
};
var utils$b = utils$d;
function InterceptorManager$1() {
  this.handlers = [];
}
InterceptorManager$1.prototype.use = function use(fulfilled, rejected, options) {
  this.handlers.push({
    fulfilled,
    rejected,
    synchronous: options ? options.synchronous : false,
    runWhen: options ? options.runWhen : null
  });
  return this.handlers.length - 1;
};
InterceptorManager$1.prototype.eject = function eject(id) {
  if (this.handlers[id]) {
    this.handlers[id] = null;
  }
};
InterceptorManager$1.prototype.forEach = function forEach2(fn) {
  utils$b.forEach(this.handlers, function forEachHandler(h) {
    if (h !== null) {
      fn(h);
    }
  });
};
var InterceptorManager_1 = InterceptorManager$1;
var utils$a = utils$d;
var normalizeHeaderName$1 = function normalizeHeaderName(headers, normalizedName) {
  utils$a.forEach(headers, function processHeader(value, name2) {
    if (name2 !== normalizedName && name2.toUpperCase() === normalizedName.toUpperCase()) {
      headers[normalizedName] = value;
      delete headers[name2];
    }
  });
};
var enhanceError$2 = function enhanceError(error, config, code, request2, response) {
  error.config = config;
  if (code) {
    error.code = code;
  }
  error.request = request2;
  error.response = response;
  error.isAxiosError = true;
  error.toJSON = function toJSON() {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: this.config,
      code: this.code
    };
  };
  return error;
};
var enhanceError$1 = enhanceError$2;
var createError$2 = function createError(message, config, code, request2, response) {
  var error = new Error(message);
  return enhanceError$1(error, config, code, request2, response);
};
var createError$1 = createError$2;
var settle$1 = function settle(resolve, reject, response) {
  var validateStatus2 = response.config.validateStatus;
  if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
    resolve(response);
  } else {
    reject(createError$1("Request failed with status code " + response.status, response.config, null, response.request, response));
  }
};
var utils$9 = utils$d;
var cookies$1 = utils$9.isStandardBrowserEnv() ? function standardBrowserEnv() {
  return {
    write: function write(name2, value, expires, path, domain, secure) {
      var cookie = [];
      cookie.push(name2 + "=" + encodeURIComponent(value));
      if (utils$9.isNumber(expires)) {
        cookie.push("expires=" + new Date(expires).toGMTString());
      }
      if (utils$9.isString(path)) {
        cookie.push("path=" + path);
      }
      if (utils$9.isString(domain)) {
        cookie.push("domain=" + domain);
      }
      if (secure === true) {
        cookie.push("secure");
      }
      document.cookie = cookie.join("; ");
    },
    read: function read(name2) {
      var match = document.cookie.match(new RegExp("(^|;\\s*)(" + name2 + ")=([^;]*)"));
      return match ? decodeURIComponent(match[3]) : null;
    },
    remove: function remove(name2) {
      this.write(name2, "", Date.now() - 864e5);
    }
  };
}() : function nonStandardBrowserEnv() {
  return {
    write: function write() {
    },
    read: function read() {
      return null;
    },
    remove: function remove() {
    }
  };
}();
var isAbsoluteURL$1 = function isAbsoluteURL(url) {
  return /^([a-z][a-z\d\+\-\.]*:)?\/\//i.test(url);
};
var combineURLs$1 = function combineURLs(baseURL, relativeURL) {
  return relativeURL ? baseURL.replace(/\/+$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
};
var isAbsoluteURL2 = isAbsoluteURL$1;
var combineURLs2 = combineURLs$1;
var buildFullPath$1 = function buildFullPath(baseURL, requestedURL) {
  if (baseURL && !isAbsoluteURL2(requestedURL)) {
    return combineURLs2(baseURL, requestedURL);
  }
  return requestedURL;
};
var utils$8 = utils$d;
var ignoreDuplicateOf = [
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
];
var parseHeaders$1 = function parseHeaders(headers) {
  var parsed = {};
  var key;
  var val;
  var i;
  if (!headers) {
    return parsed;
  }
  utils$8.forEach(headers.split("\n"), function parser(line) {
    i = line.indexOf(":");
    key = utils$8.trim(line.substr(0, i)).toLowerCase();
    val = utils$8.trim(line.substr(i + 1));
    if (key) {
      if (parsed[key] && ignoreDuplicateOf.indexOf(key) >= 0) {
        return;
      }
      if (key === "set-cookie") {
        parsed[key] = (parsed[key] ? parsed[key] : []).concat([val]);
      } else {
        parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
      }
    }
  });
  return parsed;
};
var utils$7 = utils$d;
var isURLSameOrigin$1 = utils$7.isStandardBrowserEnv() ? function standardBrowserEnv2() {
  var msie = /(msie|trident)/i.test(navigator.userAgent);
  var urlParsingNode = document.createElement("a");
  var originURL;
  function resolveURL(url) {
    var href = url;
    if (msie) {
      urlParsingNode.setAttribute("href", href);
      href = urlParsingNode.href;
    }
    urlParsingNode.setAttribute("href", href);
    return {
      href: urlParsingNode.href,
      protocol: urlParsingNode.protocol ? urlParsingNode.protocol.replace(/:$/, "") : "",
      host: urlParsingNode.host,
      search: urlParsingNode.search ? urlParsingNode.search.replace(/^\?/, "") : "",
      hash: urlParsingNode.hash ? urlParsingNode.hash.replace(/^#/, "") : "",
      hostname: urlParsingNode.hostname,
      port: urlParsingNode.port,
      pathname: urlParsingNode.pathname.charAt(0) === "/" ? urlParsingNode.pathname : "/" + urlParsingNode.pathname
    };
  }
  originURL = resolveURL(window.location.href);
  return function isURLSameOrigin2(requestURL) {
    var parsed = utils$7.isString(requestURL) ? resolveURL(requestURL) : requestURL;
    return parsed.protocol === originURL.protocol && parsed.host === originURL.host;
  };
}() : function nonStandardBrowserEnv2() {
  return function isURLSameOrigin2() {
    return true;
  };
}();
var utils$6 = utils$d;
var settle2 = settle$1;
var cookies = cookies$1;
var buildURL$1 = buildURL$2;
var buildFullPath2 = buildFullPath$1;
var parseHeaders2 = parseHeaders$1;
var isURLSameOrigin = isURLSameOrigin$1;
var createError2 = createError$2;
var xhr = function xhrAdapter(config) {
  return new Promise(function dispatchXhrRequest(resolve, reject) {
    var requestData = config.data;
    var requestHeaders = config.headers;
    var responseType = config.responseType;
    if (utils$6.isFormData(requestData)) {
      delete requestHeaders["Content-Type"];
    }
    var request2 = new XMLHttpRequest();
    if (config.auth) {
      var username = config.auth.username || "";
      var password = config.auth.password ? unescape(encodeURIComponent(config.auth.password)) : "";
      requestHeaders.Authorization = "Basic " + btoa(username + ":" + password);
    }
    var fullPath = buildFullPath2(config.baseURL, config.url);
    request2.open(config.method.toUpperCase(), buildURL$1(fullPath, config.params, config.paramsSerializer), true);
    request2.timeout = config.timeout;
    function onloadend() {
      if (!request2) {
        return;
      }
      var responseHeaders = "getAllResponseHeaders" in request2 ? parseHeaders2(request2.getAllResponseHeaders()) : null;
      var responseData = !responseType || responseType === "text" || responseType === "json" ? request2.responseText : request2.response;
      var response = {
        data: responseData,
        status: request2.status,
        statusText: request2.statusText,
        headers: responseHeaders,
        config,
        request: request2
      };
      settle2(resolve, reject, response);
      request2 = null;
    }
    if ("onloadend" in request2) {
      request2.onloadend = onloadend;
    } else {
      request2.onreadystatechange = function handleLoad() {
        if (!request2 || request2.readyState !== 4) {
          return;
        }
        if (request2.status === 0 && !(request2.responseURL && request2.responseURL.indexOf("file:") === 0)) {
          return;
        }
        setTimeout(onloadend);
      };
    }
    request2.onabort = function handleAbort() {
      if (!request2) {
        return;
      }
      reject(createError2("Request aborted", config, "ECONNABORTED", request2));
      request2 = null;
    };
    request2.onerror = function handleError() {
      reject(createError2("Network Error", config, null, request2));
      request2 = null;
    };
    request2.ontimeout = function handleTimeout() {
      var timeoutErrorMessage = "timeout of " + config.timeout + "ms exceeded";
      if (config.timeoutErrorMessage) {
        timeoutErrorMessage = config.timeoutErrorMessage;
      }
      reject(createError2(timeoutErrorMessage, config, config.transitional && config.transitional.clarifyTimeoutError ? "ETIMEDOUT" : "ECONNABORTED", request2));
      request2 = null;
    };
    if (utils$6.isStandardBrowserEnv()) {
      var xsrfValue = (config.withCredentials || isURLSameOrigin(fullPath)) && config.xsrfCookieName ? cookies.read(config.xsrfCookieName) : void 0;
      if (xsrfValue) {
        requestHeaders[config.xsrfHeaderName] = xsrfValue;
      }
    }
    if ("setRequestHeader" in request2) {
      utils$6.forEach(requestHeaders, function setRequestHeader(val, key) {
        if (typeof requestData === "undefined" && key.toLowerCase() === "content-type") {
          delete requestHeaders[key];
        } else {
          request2.setRequestHeader(key, val);
        }
      });
    }
    if (!utils$6.isUndefined(config.withCredentials)) {
      request2.withCredentials = !!config.withCredentials;
    }
    if (responseType && responseType !== "json") {
      request2.responseType = config.responseType;
    }
    if (typeof config.onDownloadProgress === "function") {
      request2.addEventListener("progress", config.onDownloadProgress);
    }
    if (typeof config.onUploadProgress === "function" && request2.upload) {
      request2.upload.addEventListener("progress", config.onUploadProgress);
    }
    if (config.cancelToken) {
      config.cancelToken.promise.then(function onCanceled(cancel) {
        if (!request2) {
          return;
        }
        request2.abort();
        reject(cancel);
        request2 = null;
      });
    }
    if (!requestData) {
      requestData = null;
    }
    request2.send(requestData);
  });
};
var utils$5 = utils$d;
var normalizeHeaderName2 = normalizeHeaderName$1;
var enhanceError2 = enhanceError$2;
var DEFAULT_CONTENT_TYPE = {
  "Content-Type": "application/x-www-form-urlencoded"
};
function setContentTypeIfUnset(headers, value) {
  if (!utils$5.isUndefined(headers) && utils$5.isUndefined(headers["Content-Type"])) {
    headers["Content-Type"] = value;
  }
}
function getDefaultAdapter() {
  var adapter;
  if (typeof XMLHttpRequest !== "undefined") {
    adapter = xhr;
  } else if (typeof process !== "undefined" && Object.prototype.toString.call(process) === "[object process]") {
    adapter = xhr;
  }
  return adapter;
}
function stringifySafely(rawValue, parser, encoder) {
  if (utils$5.isString(rawValue)) {
    try {
      (parser || JSON.parse)(rawValue);
      return utils$5.trim(rawValue);
    } catch (e) {
      if (e.name !== "SyntaxError") {
        throw e;
      }
    }
  }
  return (encoder || JSON.stringify)(rawValue);
}
var defaults$3 = {
  transitional: {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false
  },
  adapter: getDefaultAdapter(),
  transformRequest: [function transformRequest(data, headers) {
    normalizeHeaderName2(headers, "Accept");
    normalizeHeaderName2(headers, "Content-Type");
    if (utils$5.isFormData(data) || utils$5.isArrayBuffer(data) || utils$5.isBuffer(data) || utils$5.isStream(data) || utils$5.isFile(data) || utils$5.isBlob(data)) {
      return data;
    }
    if (utils$5.isArrayBufferView(data)) {
      return data.buffer;
    }
    if (utils$5.isURLSearchParams(data)) {
      setContentTypeIfUnset(headers, "application/x-www-form-urlencoded;charset=utf-8");
      return data.toString();
    }
    if (utils$5.isObject(data) || headers && headers["Content-Type"] === "application/json") {
      setContentTypeIfUnset(headers, "application/json");
      return stringifySafely(data);
    }
    return data;
  }],
  transformResponse: [function transformResponse(data) {
    var transitional2 = this.transitional;
    var silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
    var forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
    var strictJSONParsing = !silentJSONParsing && this.responseType === "json";
    if (strictJSONParsing || forcedJSONParsing && utils$5.isString(data) && data.length) {
      try {
        return JSON.parse(data);
      } catch (e) {
        if (strictJSONParsing) {
          if (e.name === "SyntaxError") {
            throw enhanceError2(e, this, "E_JSON_PARSE");
          }
          throw e;
        }
      }
    }
    return data;
  }],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  validateStatus: function validateStatus(status) {
    return status >= 200 && status < 300;
  }
};
defaults$3.headers = {
  common: {
    "Accept": "application/json, text/plain, */*"
  }
};
utils$5.forEach(["delete", "get", "head"], function forEachMethodNoData(method) {
  defaults$3.headers[method] = {};
});
utils$5.forEach(["post", "put", "patch"], function forEachMethodWithData(method) {
  defaults$3.headers[method] = utils$5.merge(DEFAULT_CONTENT_TYPE);
});
var defaults_1 = defaults$3;
var utils$4 = utils$d;
var defaults$2 = defaults_1;
var transformData$1 = function transformData(data, headers, fns) {
  var context = this || defaults$2;
  utils$4.forEach(fns, function transform(fn) {
    data = fn.call(context, data, headers);
  });
  return data;
};
var isCancel$1 = function isCancel(value) {
  return !!(value && value.__CANCEL__);
};
var utils$3 = utils$d;
var transformData2 = transformData$1;
var isCancel2 = isCancel$1;
var defaults$1 = defaults_1;
function throwIfCancellationRequested(config) {
  if (config.cancelToken) {
    config.cancelToken.throwIfRequested();
  }
}
var dispatchRequest$1 = function dispatchRequest(config) {
  throwIfCancellationRequested(config);
  config.headers = config.headers || {};
  config.data = transformData2.call(config, config.data, config.headers, config.transformRequest);
  config.headers = utils$3.merge(config.headers.common || {}, config.headers[config.method] || {}, config.headers);
  utils$3.forEach(["delete", "get", "head", "post", "put", "patch", "common"], function cleanHeaderConfig(method) {
    delete config.headers[method];
  });
  var adapter = config.adapter || defaults$1.adapter;
  return adapter(config).then(function onAdapterResolution(response) {
    throwIfCancellationRequested(config);
    response.data = transformData2.call(config, response.data, response.headers, config.transformResponse);
    return response;
  }, function onAdapterRejection(reason) {
    if (!isCancel2(reason)) {
      throwIfCancellationRequested(config);
      if (reason && reason.response) {
        reason.response.data = transformData2.call(config, reason.response.data, reason.response.headers, config.transformResponse);
      }
    }
    return Promise.reject(reason);
  });
};
var utils$2 = utils$d;
var mergeConfig$2 = function mergeConfig(config1, config2) {
  config2 = config2 || {};
  var config = {};
  var valueFromConfig2Keys = ["url", "method", "data"];
  var mergeDeepPropertiesKeys = ["headers", "auth", "proxy", "params"];
  var defaultToConfig2Keys = [
    "baseURL",
    "transformRequest",
    "transformResponse",
    "paramsSerializer",
    "timeout",
    "timeoutMessage",
    "withCredentials",
    "adapter",
    "responseType",
    "xsrfCookieName",
    "xsrfHeaderName",
    "onUploadProgress",
    "onDownloadProgress",
    "decompress",
    "maxContentLength",
    "maxBodyLength",
    "maxRedirects",
    "transport",
    "httpAgent",
    "httpsAgent",
    "cancelToken",
    "socketPath",
    "responseEncoding"
  ];
  var directMergeKeys = ["validateStatus"];
  function getMergedValue(target, source2) {
    if (utils$2.isPlainObject(target) && utils$2.isPlainObject(source2)) {
      return utils$2.merge(target, source2);
    } else if (utils$2.isPlainObject(source2)) {
      return utils$2.merge({}, source2);
    } else if (utils$2.isArray(source2)) {
      return source2.slice();
    }
    return source2;
  }
  function mergeDeepProperties(prop2) {
    if (!utils$2.isUndefined(config2[prop2])) {
      config[prop2] = getMergedValue(config1[prop2], config2[prop2]);
    } else if (!utils$2.isUndefined(config1[prop2])) {
      config[prop2] = getMergedValue(void 0, config1[prop2]);
    }
  }
  utils$2.forEach(valueFromConfig2Keys, function valueFromConfig2(prop2) {
    if (!utils$2.isUndefined(config2[prop2])) {
      config[prop2] = getMergedValue(void 0, config2[prop2]);
    }
  });
  utils$2.forEach(mergeDeepPropertiesKeys, mergeDeepProperties);
  utils$2.forEach(defaultToConfig2Keys, function defaultToConfig2(prop2) {
    if (!utils$2.isUndefined(config2[prop2])) {
      config[prop2] = getMergedValue(void 0, config2[prop2]);
    } else if (!utils$2.isUndefined(config1[prop2])) {
      config[prop2] = getMergedValue(void 0, config1[prop2]);
    }
  });
  utils$2.forEach(directMergeKeys, function merge2(prop2) {
    if (prop2 in config2) {
      config[prop2] = getMergedValue(config1[prop2], config2[prop2]);
    } else if (prop2 in config1) {
      config[prop2] = getMergedValue(void 0, config1[prop2]);
    }
  });
  var axiosKeys = valueFromConfig2Keys.concat(mergeDeepPropertiesKeys).concat(defaultToConfig2Keys).concat(directMergeKeys);
  var otherKeys = Object.keys(config1).concat(Object.keys(config2)).filter(function filterAxiosKeys(key) {
    return axiosKeys.indexOf(key) === -1;
  });
  utils$2.forEach(otherKeys, mergeDeepProperties);
  return config;
};
const name = "axios";
const version = "0.21.4";
const description = "Promise based HTTP client for the browser and node.js";
const main = "index.js";
const scripts = {
  test: "grunt test",
  start: "node ./sandbox/server.js",
  build: "NODE_ENV=production grunt build",
  preversion: "npm test",
  version: "npm run build && grunt version && git add -A dist && git add CHANGELOG.md bower.json package.json",
  postversion: "git push && git push --tags",
  examples: "node ./examples/server.js",
  coveralls: "cat coverage/lcov.info | ./node_modules/coveralls/bin/coveralls.js",
  fix: "eslint --fix lib/**/*.js"
};
const repository = {
  type: "git",
  url: "https://github.com/axios/axios.git"
};
const keywords = [
  "xhr",
  "http",
  "ajax",
  "promise",
  "node"
];
const author = "Matt Zabriskie";
const license = "MIT";
const bugs = {
  url: "https://github.com/axios/axios/issues"
};
const homepage = "https://axios-http.com";
const devDependencies = {
  coveralls: "^3.0.0",
  "es6-promise": "^4.2.4",
  grunt: "^1.3.0",
  "grunt-banner": "^0.6.0",
  "grunt-cli": "^1.2.0",
  "grunt-contrib-clean": "^1.1.0",
  "grunt-contrib-watch": "^1.0.0",
  "grunt-eslint": "^23.0.0",
  "grunt-karma": "^4.0.0",
  "grunt-mocha-test": "^0.13.3",
  "grunt-ts": "^6.0.0-beta.19",
  "grunt-webpack": "^4.0.2",
  "istanbul-instrumenter-loader": "^1.0.0",
  "jasmine-core": "^2.4.1",
  karma: "^6.3.2",
  "karma-chrome-launcher": "^3.1.0",
  "karma-firefox-launcher": "^2.1.0",
  "karma-jasmine": "^1.1.1",
  "karma-jasmine-ajax": "^0.1.13",
  "karma-safari-launcher": "^1.0.0",
  "karma-sauce-launcher": "^4.3.6",
  "karma-sinon": "^1.0.5",
  "karma-sourcemap-loader": "^0.3.8",
  "karma-webpack": "^4.0.2",
  "load-grunt-tasks": "^3.5.2",
  minimist: "^1.2.0",
  mocha: "^8.2.1",
  sinon: "^4.5.0",
  "terser-webpack-plugin": "^4.2.3",
  typescript: "^4.0.5",
  "url-search-params": "^0.10.0",
  webpack: "^4.44.2",
  "webpack-dev-server": "^3.11.0"
};
const browser = {
  "./lib/adapters/http.js": "./lib/adapters/xhr.js"
};
const jsdelivr = "dist/axios.min.js";
const unpkg = "dist/axios.min.js";
const typings = "./index.d.ts";
const dependencies = {
  "follow-redirects": "^1.14.0"
};
const bundlesize = [
  {
    path: "./dist/axios.min.js",
    threshold: "5kB"
  }
];
var require$$0 = {
  name,
  version,
  description,
  main,
  scripts,
  repository,
  keywords,
  author,
  license,
  bugs,
  homepage,
  devDependencies,
  browser,
  jsdelivr,
  unpkg,
  typings,
  dependencies,
  bundlesize
};
var pkg = require$$0;
var validators$1 = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(function(type, i) {
  validators$1[type] = function validator2(thing) {
    return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
  };
});
var deprecatedWarnings = {};
var currentVerArr = pkg.version.split(".");
function isOlderVersion(version2, thanVersion) {
  var pkgVersionArr = thanVersion ? thanVersion.split(".") : currentVerArr;
  var destVer = version2.split(".");
  for (var i = 0; i < 3; i++) {
    if (pkgVersionArr[i] > destVer[i]) {
      return true;
    } else if (pkgVersionArr[i] < destVer[i]) {
      return false;
    }
  }
  return false;
}
validators$1.transitional = function transitional(validator2, version2, message) {
  var isDeprecated = version2 && isOlderVersion(version2);
  function formatMessage(opt, desc) {
    return "[Axios v" + pkg.version + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
  }
  return function(value, opt, opts) {
    if (validator2 === false) {
      throw new Error(formatMessage(opt, " has been removed in " + version2));
    }
    if (isDeprecated && !deprecatedWarnings[opt]) {
      deprecatedWarnings[opt] = true;
      console.warn(formatMessage(opt, " has been deprecated since v" + version2 + " and will be removed in the near future"));
    }
    return validator2 ? validator2(value, opt, opts) : true;
  };
};
function assertOptions(options, schema, allowUnknown) {
  if (typeof options !== "object") {
    throw new TypeError("options must be an object");
  }
  var keys = Object.keys(options);
  var i = keys.length;
  while (i-- > 0) {
    var opt = keys[i];
    var validator2 = schema[opt];
    if (validator2) {
      var value = options[opt];
      var result = value === void 0 || validator2(value, opt, options);
      if (result !== true) {
        throw new TypeError("option " + opt + " must be " + result);
      }
      continue;
    }
    if (allowUnknown !== true) {
      throw Error("Unknown option " + opt);
    }
  }
}
var validator$1 = {
  isOlderVersion,
  assertOptions,
  validators: validators$1
};
var utils$1 = utils$d;
var buildURL2 = buildURL$2;
var InterceptorManager = InterceptorManager_1;
var dispatchRequest2 = dispatchRequest$1;
var mergeConfig$1 = mergeConfig$2;
var validator = validator$1;
var validators = validator.validators;
function Axios$1(instanceConfig) {
  this.defaults = instanceConfig;
  this.interceptors = {
    request: new InterceptorManager(),
    response: new InterceptorManager()
  };
}
Axios$1.prototype.request = function request(config) {
  if (typeof config === "string") {
    config = arguments[1] || {};
    config.url = arguments[0];
  } else {
    config = config || {};
  }
  config = mergeConfig$1(this.defaults, config);
  if (config.method) {
    config.method = config.method.toLowerCase();
  } else if (this.defaults.method) {
    config.method = this.defaults.method.toLowerCase();
  } else {
    config.method = "get";
  }
  var transitional2 = config.transitional;
  if (transitional2 !== void 0) {
    validator.assertOptions(transitional2, {
      silentJSONParsing: validators.transitional(validators.boolean, "1.0.0"),
      forcedJSONParsing: validators.transitional(validators.boolean, "1.0.0"),
      clarifyTimeoutError: validators.transitional(validators.boolean, "1.0.0")
    }, false);
  }
  var requestInterceptorChain = [];
  var synchronousRequestInterceptors = true;
  this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
    if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
      return;
    }
    synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
    requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
  });
  var responseInterceptorChain = [];
  this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
    responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
  });
  var promise;
  if (!synchronousRequestInterceptors) {
    var chain = [dispatchRequest2, void 0];
    Array.prototype.unshift.apply(chain, requestInterceptorChain);
    chain = chain.concat(responseInterceptorChain);
    promise = Promise.resolve(config);
    while (chain.length) {
      promise = promise.then(chain.shift(), chain.shift());
    }
    return promise;
  }
  var newConfig = config;
  while (requestInterceptorChain.length) {
    var onFulfilled = requestInterceptorChain.shift();
    var onRejected = requestInterceptorChain.shift();
    try {
      newConfig = onFulfilled(newConfig);
    } catch (error) {
      onRejected(error);
      break;
    }
  }
  try {
    promise = dispatchRequest2(newConfig);
  } catch (error) {
    return Promise.reject(error);
  }
  while (responseInterceptorChain.length) {
    promise = promise.then(responseInterceptorChain.shift(), responseInterceptorChain.shift());
  }
  return promise;
};
Axios$1.prototype.getUri = function getUri(config) {
  config = mergeConfig$1(this.defaults, config);
  return buildURL2(config.url, config.params, config.paramsSerializer).replace(/^\?/, "");
};
utils$1.forEach(["delete", "get", "head", "options"], function forEachMethodNoData2(method) {
  Axios$1.prototype[method] = function(url, config) {
    return this.request(mergeConfig$1(config || {}, {
      method,
      url,
      data: (config || {}).data
    }));
  };
});
utils$1.forEach(["post", "put", "patch"], function forEachMethodWithData2(method) {
  Axios$1.prototype[method] = function(url, data, config) {
    return this.request(mergeConfig$1(config || {}, {
      method,
      url,
      data
    }));
  };
});
var Axios_1 = Axios$1;
function Cancel$1(message) {
  this.message = message;
}
Cancel$1.prototype.toString = function toString2() {
  return "Cancel" + (this.message ? ": " + this.message : "");
};
Cancel$1.prototype.__CANCEL__ = true;
var Cancel_1 = Cancel$1;
var Cancel = Cancel_1;
function CancelToken(executor) {
  if (typeof executor !== "function") {
    throw new TypeError("executor must be a function.");
  }
  var resolvePromise;
  this.promise = new Promise(function promiseExecutor(resolve) {
    resolvePromise = resolve;
  });
  var token = this;
  executor(function cancel(message) {
    if (token.reason) {
      return;
    }
    token.reason = new Cancel(message);
    resolvePromise(token.reason);
  });
}
CancelToken.prototype.throwIfRequested = function throwIfRequested() {
  if (this.reason) {
    throw this.reason;
  }
};
CancelToken.source = function source() {
  var cancel;
  var token = new CancelToken(function executor(c) {
    cancel = c;
  });
  return {
    token,
    cancel
  };
};
var CancelToken_1 = CancelToken;
var spread = function spread2(callback) {
  return function wrap(arr) {
    return callback.apply(null, arr);
  };
};
var isAxiosError = function isAxiosError2(payload) {
  return typeof payload === "object" && payload.isAxiosError === true;
};
var utils = utils$d;
var bind2 = bind$2;
var Axios = Axios_1;
var mergeConfig2 = mergeConfig$2;
var defaults = defaults_1;
function createInstance(defaultConfig) {
  var context = new Axios(defaultConfig);
  var instance = bind2(Axios.prototype.request, context);
  utils.extend(instance, Axios.prototype, context);
  utils.extend(instance, context);
  return instance;
}
var axios$1 = createInstance(defaults);
axios$1.Axios = Axios;
axios$1.create = function create(instanceConfig) {
  return createInstance(mergeConfig2(axios$1.defaults, instanceConfig));
};
axios$1.Cancel = Cancel_1;
axios$1.CancelToken = CancelToken_1;
axios$1.isCancel = isCancel$1;
axios$1.all = function all(promises) {
  return Promise.all(promises);
};
axios$1.spread = spread;
axios$1.isAxiosError = isAxiosError;
axios$2.exports = axios$1;
axios$2.exports.default = axios$1;
var axios = axios$2.exports;
const _sfc_main$2 = {
  name: "SurveyDialog",
  emits: ["update-surveyVisible"],
  components: {
    Clock: clock,
    LoginDialog
  },
  props: {
    surveyVisible: {
      type: Boolean,
      default: false
    },
    formData: {
      type: String,
      default: ""
    },
    code: {
      type: String
    }
  },
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    const urlAxios = appContext.config.globalProperties.awsuiaxios;
    const ruleForm = ref(null);
    const awsuiDialog = ref(null);
    let isShowFixed = ref(false);
    let form = reactive({
      radioQ1Value: "",
      radioQ2Value: "",
      checkListQ1Value: [],
      checkListQ2Value: [],
      scoreValue: null,
      questionInput: "",
      userName: "",
      userPhone: "",
      userAddress: "",
      isBackVisit: "",
      isJoin: ""
    });
    let rules = reactive({
      questionInput: [
        { min: 1, max: 10, message: " ", trigger: ["blur", "change"] }
      ]
    });
    let currentData = reactive({
      traceCode: "",
      surveyTitle: "",
      joinExchangeGift: null,
      radioQ1Options: {},
      radioQ2Options: {},
      checkboxQ1Options: {},
      checkboxQ2Options: {},
      questionAnswerOptions: {},
      backVisitOptions: {},
      scoreList: [
        {
          value: 1,
          label: "1"
        },
        {
          value: 2,
          label: "2"
        },
        {
          value: 3,
          label: "3"
        },
        {
          value: 4,
          label: "4"
        },
        {
          value: 5,
          label: "5"
        },
        {
          value: 6,
          label: "6"
        },
        {
          value: 7,
          label: "7"
        },
        {
          value: 8,
          label: "8"
        },
        {
          value: 9,
          label: "9"
        },
        {
          value: 10,
          label: "10"
        }
      ],
      lowDes: "\u4E0D\u63A8\u8350",
      highDes: "\u6781\u53EF\u80FD"
    });
    watch(() => props.formData, (newVal, oldVal) => {
      console.log(newVal, "survey\u76D1\u542C\u7684\u503C");
      if (newVal && newVal !== "{}") {
        let {
          title,
          joinExchangeGift,
          radioQ1Options,
          radioQ2Options,
          checkboxQ1Options,
          checkboxQ2Options,
          questionAnswerOptions,
          backVisitOptions,
          traceCode,
          lowDes,
          highDes
        } = JSON.parse(newVal);
        currentData.surveyTitle = title;
        currentData.radioQ1Options = radioQ1Options;
        currentData.radioQ2Options = radioQ2Options;
        currentData.checkboxQ1Options = checkboxQ1Options;
        currentData.checkboxQ2Options = checkboxQ2Options;
        currentData.questionAnswerOptions = questionAnswerOptions;
        if ($this.awsuiTools.isNull(questionAnswerOptions.noValueTip)) {
          questionAnswerOptions.noValueTip = "\u8BF7\u8F93\u5165\u60A8\u7684\u7B54\u6848";
        }
        currentData.backVisitOptions = backVisitOptions;
        currentData.joinExchangeGift = joinExchangeGift;
        currentData.traceCode = traceCode;
        currentData.lowDes = lowDes;
        currentData.highDes = highDes;
      }
    }, {
      immediate: true,
      deep: true
    });
    watch(() => $this.$store.state.publishModel.loginFlag, (val) => {
      console.log(val, "\u76D1\u542C\u767B\u5F55\u72B6\u6001");
      if (val === 1) {
        form.isJoin = "";
        $this.$refs.LoginDialogRef.newVisible = false;
      }
    }, { deep: true });
    let npsCode = computed({
      get: () => {
        return props.code;
      }
    });
    let Q1RadioShow = computed({
      get: () => {
        let boolVal = null;
        if (currentData.radioQ1Options !== null) {
          if (!currentData.radioQ1Options.questionName) {
            boolVal = false;
            return;
          }
          if (currentData.radioQ1Options.isBinding) {
            let strArr = currentData.radioQ1Options.bindingRulesScore.split("");
            if (strArr[0] === ">") {
              if (!!form.scoreValue && form.scoreValue > Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            } else {
              if (!!form.scoreValue && form.scoreValue < Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            }
          } else {
            boolVal = true;
          }
        } else {
          boolVal = false;
        }
        return boolVal;
      }
    });
    let Q2RadioShow = computed({
      get: () => {
        let boolVal = null;
        if (currentData.radioQ2Options !== null) {
          if (!currentData.radioQ2Options.questionName) {
            boolVal = false;
            return;
          }
          if (currentData.radioQ2Options.isBinding) {
            let strArr = currentData.radioQ2Options.bindingRulesScore.split("");
            if (strArr[0] === ">") {
              if (!!form.scoreValue && form.scoreValue > Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            } else {
              if (!!form.scoreValue && form.scoreValue < Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            }
          } else {
            boolVal = true;
          }
        } else {
          boolVal = false;
        }
        return boolVal;
      }
    });
    let Q1CheckboxShow = computed({
      get: () => {
        let boolVal = null;
        if (currentData.checkboxQ1Options !== null) {
          if (!currentData.checkboxQ1Options.questionName) {
            boolVal = false;
            return;
          }
          if (currentData.checkboxQ1Options.isBinding) {
            let strArr = currentData.checkboxQ1Options.bindingRulesScore.split("");
            if (strArr[0] === ">") {
              if (!!form.scoreValue && form.scoreValue > Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            } else {
              if (!!form.scoreValue && form.scoreValue < Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            }
          } else {
            boolVal = true;
          }
        } else {
          boolVal = false;
        }
        return boolVal;
      }
    });
    let Q2CheckboxShow = computed({
      get: () => {
        let boolVal = null;
        if (currentData.checkboxQ2Options !== null) {
          if (!currentData.checkboxQ2Options.questionName) {
            boolVal = false;
            return;
          }
          if (currentData.checkboxQ2Options.isBinding) {
            let strArr = currentData.checkboxQ2Options.bindingRulesScore.split("");
            if (strArr[0] === ">") {
              if (!!form.scoreValue && form.scoreValue > Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            } else {
              if (!!form.scoreValue && form.scoreValue < Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            }
          } else {
            boolVal = true;
          }
        } else {
          boolVal = false;
        }
        return boolVal;
      }
    });
    let questionAnswerShow = computed({
      get: () => {
        let boolVal = null;
        if (currentData.questionAnswerOptions !== null) {
          if (!currentData.questionAnswerOptions.questionName) {
            boolVal = false;
            return;
          }
          if (currentData.questionAnswerOptions.isBinding) {
            let strArr = currentData.questionAnswerOptions.bindingRulesScore.split("");
            if (strArr[0] === ">") {
              if (!!form.scoreValue && form.scoreValue > Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            } else {
              if (!!form.scoreValue && form.scoreValue < Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            }
          } else {
            boolVal = true;
          }
        } else {
          boolVal = false;
        }
        return boolVal;
      }
    });
    let backVisitShow = computed({
      get: () => {
        let boolVal = null;
        if (currentData.backVisitOptions !== null) {
          if (!currentData.backVisitOptions.isAsk)
            return false;
          if (currentData.backVisitOptions.isBinding) {
            let strArr = currentData.backVisitOptions.bindingRulesScore.split("");
            if (strArr[0] === ">") {
              if (!!form.scoreValue && form.scoreValue > Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            } else {
              if (!!form.scoreValue && form.scoreValue < Number(strArr[1])) {
                boolVal = true;
              } else {
                boolVal = false;
              }
            }
          } else {
            boolVal = true;
          }
        } else {
          boolVal = false;
        }
        return boolVal;
      }
    });
    let joinExchangeShow = computed({
      get: () => {
        return !!currentData.joinExchangeGift;
      }
    });
    let radioSerialQ2 = computed({
      get: () => {
        let str = "";
        if (Q1RadioShow.value) {
          str = "2. ";
        } else if (!Q1RadioShow.value && Q2RadioShow.value) {
          str = "1. ";
        } else {
          str = "";
        }
        return str;
      }
    });
    let checkboxSerialQ1 = computed({
      get: () => {
        let str = "";
        if (Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value) {
          str = "3. ";
        } else if (Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value || !Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value) {
          str = "2. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value) {
          str = "1. ";
        } else {
          str = "";
        }
        return str;
      }
    });
    let checkboxSerialQ2 = computed({
      get: () => {
        let str = "";
        if (Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value) {
          str = "4. ";
        } else if (!Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value || Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value) {
          str = "3.";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value) {
          str = "2.";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value) {
          str = "1. ";
        } else {
          str = "";
        }
        return str;
      }
    });
    let questionInputSerial = computed({
      get: () => {
        let str = "";
        if (Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value) {
          str = "5. ";
        } else if (!Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value || Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value) {
          str = "4. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value || !Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value || Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value) {
          str = "3. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value || !Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value) {
          str = "2. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value) {
          str = "1. ";
        } else {
          str = "";
        }
        return str;
      }
    });
    let visitSerial = computed({
      get: () => {
        let str = "";
        if (Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value) {
          str = "6. ";
        } else if (!Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value) {
          str = "5. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value) {
          str = "4. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value) {
          str = "3. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && !Q2RadioShow.value && Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || !Q1RadioShow.value && Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value || Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value) {
          str = "2. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !Q1CheckboxShow.value && !Q2CheckboxShow.value && !questionAnswerShow.value && backVisitShow.value) {
          str = "1. ";
        } else {
          str = "";
        }
        return str;
      }
    });
    let joinSerial = computed({
      get: () => {
        let str = "";
        if (Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value) {
          str = "7. ";
        } else if (!Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value) {
          str = "6. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value) {
          str = "5. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value) {
          str = "4. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value) {
          str = "3. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && !Q2RadioShow.value && checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || !Q1RadioShow.value && Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value || Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value) {
          str = "2. ";
        } else if (!Q1RadioShow.value && !Q2RadioShow.value && !checkboxSerialQ1.value && !checkboxSerialQ2.value && !questionInputSerial.value && !backVisitShow.value && joinExchangeShow.value) {
          str = "1. ";
        } else {
          str = "";
        }
        return str;
      }
    });
    let newSurveyVisible = computed({
      get: () => {
        return props.surveyVisible;
      },
      set: (val) => {
        context.emit("update-surveyVisible", val);
      }
    });
    const methods = {
      watchDom() {
        let erd = elementResizeDetector();
        erd.listenTo(document.querySelector(".ch-nps-survey-form"), function(element) {
          nextTick(() => {
            if (element.scrollHeight > element.clientHeight && element.scrollHeight - element.clientHeight > 36) {
              isShowFixed.value = true;
            } else {
              isShowFixed.value = false;
            }
            element.addEventListener("scroll", function(event2) {
              let eventObj = event2.target;
              if (eventObj.scrollTop + eventObj.clientHeight < eventObj.scrollHeight - 47.6) {
                isShowFixed.value = true;
              } else {
                isShowFixed.value = false;
              }
            }, true);
          });
        });
      },
      handleOpen() {
        methods.watchDom();
      },
      handleClose() {
        isShowFixed.value = false;
        ruleForm.value.resetFields();
        methods.subNpsData(-1);
      },
      subNpsData(val) {
        var nps = window.npsAPI.changeNPSObj();
        if (nps !== void 0) {
          var browser2 = window.npsAPI.getBrowserName();
          var browserVer = window.npsAPI.getBrowserVersion(browser2);
          var params = {
            tenantId: nps.tenantId,
            traceId: nps.traceId,
            traceCode: currentData.traceCode,
            npsCode: npsCode.value,
            userName: nps.userName,
            orgName: nps.org,
            title: currentData.surveyTitle,
            score: val == 0 ? form.scoreValue : val,
            isCall: form.isBackVisit == "1" ? true : false,
            callInfo: form.userName + " - " + form.userPhone + " - " + form.userAddress,
            needScore: form.isJoin == "1" ? 1 : 0,
            province: "",
            city: "",
            o1Title: currentData.radioQ1Options.questionName,
            o1value: form.radioQ1Value,
            o2title: currentData.radioQ2Options.questionName,
            o2value: form.radioQ2Value,
            s1title: currentData.checkboxQ1Options.questionName,
            s1Value: form.checkListQ1Value.toString(),
            s2Title: currentData.checkboxQ2Options.questionName,
            s2Value: form.checkListQ2Value.toString(),
            q1Title: currentData.questionAnswerOptions.questionName,
            q1Value: form.questionInput,
            platform: nps.platform,
            platformVer: nps.ver,
            biz: nps.biz,
            browser: browser2,
            browserVer,
            device: "pc",
            ip: ""
          };
          var baseUrl = window.npsAPI.baseUrl;
          if ($this.awsuiTools.isNull(baseUrl)) {
            console.log("\u8BF7\u6C42\u5F02\u5E38---\u8BF7\u6C42\u505C\u6B62 baseUrl=", baseUrl);
            return;
          }
          axios.post(baseUrl + "/add/feedback/record", params).then((res) => {
            console.log("add/feedback/record >\u8BF7\u6C42\u7ED3\u679C", res);
          }).catch((error) => {
            console.log(error);
          });
          newSurveyVisible.value = false;
        }
      },
      submitIntegral() {
        console.log($this.$store.state.publishModel.userInfo);
        urlAxios.post({
          url: "jd",
          data: {
            cmd: "CONSOLE_APPSTORE_USER_SCORE_ACTION",
            actionType: 11,
            userId: $this.$store.state.publishModel.userInfo.id,
            memo: "NPS",
            objId: "",
            objName: ""
          }
        }).then((res) => {
          console.log(res, "\u63D0\u4EA4\u79EF\u5206");
        });
      },
      changeJoinStatus(val) {
        if (val === "1") {
          if ($this.$store.state.publishModel.loginFlag) {
            console.log("\u53D1\u9001api\u52A0\u5206");
            $this.$refs.LoginDialogRef.newVisible = false;
            methods.submitIntegral();
          } else {
            $this.$refs.LoginDialogRef.newVisible = true;
          }
        } else {
          $this.$refs.LoginDialogRef.newVisible = false;
        }
        console.log(val, "\u53C2\u4E0E\u79EF\u5206\u5151\u6362\u5956\u52B1");
      },
      handleSubmit() {
        let count = 1;
        let timer = null;
        if (!$this.$store.state.publishModel.loginFlag && form.isJoin === "1") {
          $this.$refs.LoginDialogRef.newVisible = true;
          return;
        }
        clearInterval(timer);
        ruleForm.value.validate((valid, val) => {
          if (valid) {
            methods.subNpsData(0);
          } else {
            setTimeout(() => {
              let isError = document.querySelectorAll(".is-error")[0];
              let elForm = document.querySelector(".ch-nps-survey-form");
              timer = setInterval(() => {
                if (count > 2) {
                  clearInterval(timer);
                } else {
                  isError.classList.add("is-error-bg");
                  setTimeout(() => {
                    isError.classList.remove("is-error-bg");
                  }, 200);
                  count++;
                }
              }, 400);
              elForm.scrollTop = isError.offsetTop;
            }, 100);
          }
        });
      },
      handleCancel() {
        newSurveyVisible.value = false;
        console.log("\u4E0D\u53C2\u4E0E");
      },
      handleScore(val) {
        form.scoreValue = val;
        methods.watchDom();
      }
    };
    return __spreadProps(__spreadValues(__spreadValues({
      ruleForm,
      awsuiDialog,
      form
    }, toRefs(currentData)), toRefs(methods)), {
      rules,
      isShowFixed,
      npsCode,
      radioSerialQ2,
      checkboxSerialQ1,
      checkboxSerialQ2,
      questionInputSerial,
      visitSerial,
      joinSerial,
      Q1RadioShow,
      Q2RadioShow,
      Q1CheckboxShow,
      Q2CheckboxShow,
      questionAnswerShow,
      backVisitShow,
      joinExchangeShow,
      newSurveyVisible
    });
  }
};
const _withScopeId = (n) => (pushScopeId("data-v-87afa372"), n = n(), popScopeId(), n);
const _hoisted_1$2 = { class: "ch-nps-survey-overview" };
const _hoisted_2$1 = { class: "ch-nps-survey-container" };
const _hoisted_3$1 = { class: "ch-nps-title" };
const _hoisted_4$1 = { class: "ch-nps-score-btn" };
const _hoisted_5$1 = ["onClick"];
const _hoisted_6$1 = { class: "ch-nps-score-text" };
const _hoisted_7$1 = { class: "ch-nps-return-visit" };
const _hoisted_8$1 = {
  class: "ch-nps-visit-btn",
  style: { "display": "flex" }
};
const _hoisted_9$1 = /* @__PURE__ */ createTextVNode("\u662F");
const _hoisted_10$1 = /* @__PURE__ */ createTextVNode("\u5426");
const _hoisted_11$1 = {
  key: 0,
  class: "ch-nps-visit-input"
};
const _hoisted_12$1 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("span", { class: "ch-nps-line" }, null, -1));
const _hoisted_13$1 = /* @__PURE__ */ createTextVNode("\u662F");
const _hoisted_14 = /* @__PURE__ */ createTextVNode("\u5426");
const _hoisted_15 = { class: "ch-nps-footer-btn" };
const _hoisted_16 = { key: 0 };
const _hoisted_17 = /* @__PURE__ */ createTextVNode("\u63D0\u4EA4");
const _hoisted_18 = /* @__PURE__ */ createTextVNode("\u53D6\u6D88");
const _hoisted_19 = { class: "ch-nps-fixed-tooltip" };
const _hoisted_20 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("span", null, "\u63D0\u4EA4\u53EF\u83B7\u5F972\u5206\u5956\u52B1\uFF0C\u7528\u4E8E\u5151\u6362\u5546\u5E97\u5C0F\u793C\u7269", -1));
const _hoisted_21 = [
  _hoisted_20
];
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_el_input = resolveComponent("el-input");
  const _component_clock = resolveComponent("clock");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_awsui_button = resolveComponent("awsui-button");
  const _component_el_form = resolveComponent("el-form");
  const _component_awsui_dialog = resolveComponent("awsui-dialog");
  const _component_LoginDialog = resolveComponent("LoginDialog");
  return openBlock(), createElementBlock(Fragment, null, [
    createElementVNode("div", _hoisted_1$2, [
      createVNode(_component_awsui_dialog, {
        class: "ch-nps-survey-dialog",
        ref: "awsuiDialog",
        modal: false,
        "close-on-click-modal": false,
        onOpened: _ctx.handleOpen,
        onClose: _ctx.handleClose,
        modelValue: $setup.newSurveyVisible,
        "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.newSurveyVisible = $event)
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_2$1, [
            createElementVNode("div", _hoisted_3$1, [
              createElementVNode("span", null, toDisplayString(_ctx.surveyTitle), 1),
              createElementVNode("div", _hoisted_4$1, [
                createElementVNode("ul", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.scoreList, (item, index) => {
                    return openBlock(), createElementBlock("li", {
                      class: normalizeClass({ active: $setup.form.scoreValue === item.value }),
                      key: index,
                      onClick: ($event) => _ctx.handleScore(item.value),
                      type: "primary"
                    }, toDisplayString(item.label), 11, _hoisted_5$1);
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_6$1, [
                  createElementVNode("span", null, toDisplayString(_ctx.lowDes), 1),
                  createElementVNode("span", null, toDisplayString(_ctx.highDes), 1)
                ])
              ])
            ]),
            createVNode(_component_el_form, {
              class: "ch-nps-survey-form",
              ref: "ruleForm",
              model: $setup.form,
              rules: $setup.rules,
              "label-position": "top",
              "label-width": "80px",
              onSubmit: _cache[11] || (_cache[11] = withModifiers(() => {
              }, ["prevent"]))
            }, {
              default: withCtx(() => [
                $setup.Q1RadioShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 0,
                  prop: "radioQ1Value",
                  required: _ctx.radioQ1Options.required,
                  "show-message": false,
                  label: `${$setup.Q1RadioShow ? "1. " : ""}${_ctx.radioQ1Options.questionName}`,
                  style: { "margin-bottom": "8px" }
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: $setup.form.radioQ1Value,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.form.radioQ1Value = $event)
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.radioQ1Options.radioList, (item, index) => {
                          return withDirectives((openBlock(), createBlock(_component_el_radio, {
                            key: index,
                            label: item.label
                          }, null, 8, ["label"])), [
                            [vShow, index < 12]
                          ]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["required", "label"])) : createCommentVNode("", true),
                $setup.Q2RadioShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 1,
                  prop: "radioQ2Value",
                  required: _ctx.radioQ2Options.required,
                  "show-message": false,
                  label: `${$setup.radioSerialQ2}${_ctx.radioQ2Options.questionName}`,
                  style: { "margin-bottom": "8px" }
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: $setup.form.radioQ2Value,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.form.radioQ2Value = $event)
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.radioQ2Options.radioList, (item, index) => {
                          return withDirectives((openBlock(), createBlock(_component_el_radio, {
                            key: index,
                            label: item.label
                          }, null, 8, ["label"])), [
                            [vShow, index < 12]
                          ]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["required", "label"])) : createCommentVNode("", true),
                $setup.Q1CheckboxShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 2,
                  class: "ch-nps-public-checkbox",
                  prop: "checkListQ1Value",
                  required: _ctx.checkboxQ1Options.required,
                  "show-message": false,
                  label: `${$setup.checkboxSerialQ1}${_ctx.checkboxQ1Options.questionName}`
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_checkbox_group, {
                      modelValue: $setup.form.checkListQ1Value,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.form.checkListQ1Value = $event)
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.checkboxQ1Options.checkboxList, (item, index) => {
                          return openBlock(), createBlock(_component_el_checkbox, {
                            key: index,
                            label: item.label
                          }, null, 8, ["label"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["required", "label"])) : createCommentVNode("", true),
                $setup.Q2CheckboxShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 3,
                  class: "ch-nps-public-checkbox",
                  prop: "checkListQ2Value",
                  required: _ctx.checkboxQ2Options.required,
                  "show-message": false,
                  label: `${$setup.checkboxSerialQ2}${_ctx.checkboxQ2Options.questionName}`
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_checkbox_group, {
                      modelValue: $setup.form.checkListQ2Value,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.form.checkListQ2Value = $event)
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.checkboxQ2Options.checkboxList, (item, index) => {
                          return openBlock(), createBlock(_component_el_checkbox, {
                            key: index,
                            label: item.label
                          }, null, 8, ["label"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["required", "label"])) : createCommentVNode("", true),
                $setup.questionAnswerShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 4,
                  class: "ch-nps-question-input",
                  label: `${$setup.questionInputSerial}${_ctx.questionAnswerOptions.questionName}`,
                  prop: "questionInput",
                  required: _ctx.questionAnswerOptions.required,
                  "show-message": false
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: $setup.form.questionInput,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.form.questionInput = $event),
                      placeholder: _ctx.questionAnswerOptions.noValueTip
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label", "required"])) : createCommentVNode("", true),
                $setup.backVisitShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 5,
                  prop: "isBackVisit",
                  required: true,
                  "show-message": false,
                  label: `${$setup.visitSerial}\u662F\u5426\u540C\u610F\u4EA7\u54C1\u7ECF\u7406\u56DE\u8BBF?`,
                  style: { "margin-bottom": "9px" }
                }, {
                  default: withCtx(() => [
                    createElementVNode("div", _hoisted_7$1, [
                      createElementVNode("div", _hoisted_8$1, [
                        createVNode(_component_el_radio, {
                          modelValue: $setup.form.isBackVisit,
                          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.form.isBackVisit = $event),
                          label: "1"
                        }, {
                          default: withCtx(() => [
                            _hoisted_9$1
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        createVNode(_component_el_radio, {
                          modelValue: $setup.form.isBackVisit,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.form.isBackVisit = $event),
                          label: "0"
                        }, {
                          default: withCtx(() => [
                            _hoisted_10$1
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      $setup.form.isBackVisit === "1" ? (openBlock(), createElementBlock("div", _hoisted_11$1, [
                        createVNode(_component_el_form_item, {
                          prop: "userName",
                          required: true,
                          "show-message": false
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: $setup.form.userName,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.form.userName = $event),
                              placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u59D3\u540D"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        _hoisted_12$1,
                        createVNode(_component_el_form_item, {
                          prop: "userPhone",
                          required: true,
                          "show-message": false
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: $setup.form.userPhone,
                              "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.form.userPhone = $event),
                              type: "text",
                              placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u8054\u7CFB\u7535\u8BDD"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, {
                          prop: "userAddress",
                          required: true,
                          "show-message": false
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: $setup.form.userAddress,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.form.userAddress = $event),
                              class: "w-50 m-2",
                              placeholder: "\u8BF7\u8F93\u5165\u60A8\u56DE\u8BBF\u7684\u5408\u9002\u65F6\u95F4",
                              style: { "margin-left": "15px" },
                              type: "text"
                            }, {
                              suffix: withCtx(() => [
                                createVNode(_component_el_icon, { class: "el-input__icon" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_clock)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        })
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                $setup.joinExchangeShow ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 6,
                  prop: "isJoin",
                  required: true,
                  "show-message": false,
                  label: `${$setup.joinSerial}\u662F\u5426\u53C2\u4E0E\u79EF\u5206\u5956\u52B1?`,
                  style: {}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: $setup.form.isJoin,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.form.isJoin = $event),
                      onChange: _ctx.changeJoinStatus
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_radio, { label: "1" }, {
                          default: withCtx(() => [
                            _hoisted_13$1
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_radio, { label: "0" }, {
                          default: withCtx(() => [
                            _hoisted_14
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onChange"])
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                createElementVNode("div", _hoisted_15, [
                  $setup.joinExchangeShow ? (openBlock(), createElementBlock("span", _hoisted_16, "\u63D0\u4EA4\u53EF\u83B7\u5F972\u5206\u5956\u52B1\uFF0C\u7528\u4E8E\u5151\u6362\u5546\u5E97\u5C0F\u793C\u7269")) : createCommentVNode("", true),
                  createVNode(_component_awsui_button, {
                    onClick: _ctx.handleSubmit,
                    size: "large",
                    type: "primary"
                  }, {
                    default: withCtx(() => [
                      _hoisted_17
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_awsui_button, {
                    onClick: _ctx.handleCancel,
                    size: "large"
                  }, {
                    default: withCtx(() => [
                      _hoisted_18
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          withDirectives(createElementVNode("div", _hoisted_19, _hoisted_21, 512), [
            [vShow, $setup.joinExchangeShow && $setup.isShowFixed]
          ])
        ]),
        _: 1
      }, 8, ["onOpened", "onClose", "modelValue"])
    ]),
    createVNode(_component_LoginDialog, { ref: "LoginDialogRef" }, null, 512)
  ], 64);
}
var SurveyDialog = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-87afa372"]]);
const _sfc_main$1 = {
  name: "remindDialog",
  emits: ["update-remindVisible"],
  props: {
    remindVisible: {
      type: Boolean,
      default: false
    },
    optionsData: {
      type: String,
      default: ""
    },
    code: {
      type: String
    }
  },
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    const awsuiDialog = ref(null);
    let currentData = reactive({
      title: "",
      coverUrl: "",
      location: "",
      carouselOptions: {},
      textOptions: "",
      btnOptions: {},
      traceCode: "",
      autoplay: false,
      interval: 3e3,
      nowIndex: 0
    });
    let newRemindVisible = computed({
      get: () => {
        return props.remindVisible;
      },
      set: (val) => {
        context.emit("update-remindVisible", val);
      }
    });
    let newBtnWidth = computed(() => {
      let val = "";
      switch (newLocationClass.value) {
        case "right-down-1":
          val = "width:100%";
          break;
        case "right-down-2":
          val = "width:100%";
          break;
        case "middle-1":
          val = "width:36%";
          break;
        case "middle-2":
          val = "width:20%";
          break;
      }
      return val;
    });
    watch(() => props.optionsData, (newVal) => {
      console.log(newVal, "remind-\u76D1\u542C\u7684\u503C");
      if (newVal !== "{}" && newVal !== "") {
        console.log();
        const { title, coverUrl, location, carouselOptions, textOptions, btnOptions, traceCode } = JSON.parse(newVal);
        currentData.title = title;
        currentData.coverUrl = coverUrl;
        currentData.location = location;
        currentData.carouselOptions = carouselOptions;
        currentData.textOptions = textOptions;
        currentData.btnOptions = btnOptions;
        currentData.traceCode = traceCode;
      }
    }, {
      immediate: true,
      deep: true
    });
    let npsCode = computed({
      get: () => {
        return props.code;
      }
    });
    let newLocationClass = computed({
      get: () => {
        return currentData.location;
      }
    });
    let carouselHeight = computed(() => {
      let height = "";
      switch (newLocationClass.value) {
        case "right-down-1":
          if (currentData.coverUrl) {
            height = "height:76%";
          } else {
            height = "height:50%";
          }
          break;
        case "right-down-2":
          if (currentData.coverUrl) {
            height = "height:76%";
          } else {
            height = "height:50%";
          }
          break;
        case "middle-1":
          height = "height:80%;";
          break;
        case "middle-2":
          height = "height:80%;";
          break;
      }
      return height;
    });
    const methods = {
      clickIJumpUrl: (url) => {
        if (!$this.awsuiTools.isNull(url) && url) {
          window.open(url);
        }
      },
      handleOpen: () => {
      },
      handleClose: () => {
        methods.subNpsData();
        currentData.nowIndex = 0;
      },
      subNpsData: () => {
        var nps = window.npsAPI.changeNPSObj();
        if (nps !== void 0) {
          var browser2 = window.npsAPI.getBrowserName();
          var browserVer = window.npsAPI.getBrowserVersion(browser2);
          var params = {
            tenantId: nps.tenantId,
            traceId: nps.traceId,
            traceCode: currentData.traceCode,
            npsCode: npsCode.value,
            userName: nps.userName,
            orgName: nps.org,
            title: currentData.title,
            province: "",
            city: "",
            platform: nps.platform,
            platformVer: nps.ver,
            biz: nps.biz,
            browser: browser2,
            browserVer,
            device: "pc"
          };
          if ($this.awsuiTools.isNull(params.npsCode) || $this.awsuiTools.isNull(params.traceId) || $this.awsuiTools.isNull(params.traceCode) || $this.awsuiTools.isNull(params.tenantId)) {
            console.log("\u524D\u7AEF\u53C2\u6570\u8BF7\u6C42\u5F02\u5E38---\u8BF7\u6C42\u505C\u6B62", params);
            return;
          }
          var baseUrl = window.npsAPI.baseUrl;
          if ($this.awsuiTools.isNull(baseUrl)) {
            console.log("\u8BF7\u6C42\u5F02\u5E38---\u8BF7\u6C42\u505C\u6B62 baseUrl=", baseUrl);
            return;
          }
          axios.post(baseUrl + "/add/popup/record", params).then((res) => {
            console.log("add/popup/record>\u8BF7\u6C42\u7ED3\u679C", res);
            currentData.nowIndex = 0;
          }).catch((error) => {
            console.log(error);
          });
        }
      },
      handleViewMore: (url) => {
        if (!$this.awsuiTools.isNull(url)) {
          window.open(url);
        }
      },
      changeCarousel(index) {
        currentData.nowIndex = index;
      },
      toPlayer() {
      }
    };
    return __spreadProps(__spreadValues(__spreadValues({
      awsuiDialog
    }, toRefs(currentData)), toRefs(methods)), {
      newRemindVisible,
      newLocationClass,
      newBtnWidth,
      carouselHeight
    });
  }
};
const _hoisted_1$1 = { class: "ch-nps-remind-overview" };
const _hoisted_2 = {
  key: 0,
  class: "ch-nps-remind-header"
};
const _hoisted_3 = ["src"];
const _hoisted_4 = { class: "ch-nps-remind-body" };
const _hoisted_5 = ["src", "onClick"];
const _hoisted_6 = {
  key: 1,
  id: "myvideo",
  controls: "",
  style: { "width": "100%" }
};
const _hoisted_7 = ["src"];
const _hoisted_8 = /* @__PURE__ */ createTextVNode(" \u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 video \u6807\u7B7E\u3002 ");
const _hoisted_9 = {
  key: 1,
  id: "myvideo",
  controls: "",
  style: { "width": "100%" }
};
const _hoisted_10 = ["src"];
const _hoisted_11 = /* @__PURE__ */ createTextVNode(" \u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 video \u6807\u7B7E\u3002 ");
const _hoisted_12 = ["innerHTML"];
const _hoisted_13 = {
  key: 0,
  class: "ch-nps-remind-footer"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_carousel_item = resolveComponent("el-carousel-item");
  const _component_el_carousel = resolveComponent("el-carousel");
  const _component_el_image = resolveComponent("el-image");
  const _component_awsui_button = resolveComponent("awsui-button");
  const _component_awsui_dialog = resolveComponent("awsui-dialog");
  return openBlock(), createElementBlock("div", _hoisted_1$1, [
    createVNode(_component_awsui_dialog, {
      class: normalizeClass($setup.newLocationClass),
      ref: "awsuiDialog",
      modal: false,
      "close-on-click-modal": false,
      onOpened: _ctx.handleOpen,
      onClose: _ctx.handleClose,
      modelValue: $setup.newRemindVisible,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.newRemindVisible = $event)
    }, {
      default: withCtx(() => [
        !$setup.newLocationClass.includes("middle") && _ctx.coverUrl ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createElementVNode("img", { src: _ctx.coverUrl }, null, 8, _hoisted_3)
        ])) : createCommentVNode("", true),
        createElementVNode("div", {
          class: "ch-nps-title",
          style: normalizeStyle($setup.newLocationClass.includes("middle") ? "text-align:center;margin-top:30px; padding:0 35px;" : !_ctx.coverUrl ? "padding:0 35px 0 20px; margin-top:30px!important;" : "margin-left:20px;")
        }, [
          createElementVNode("span", null, toDisplayString(_ctx.title), 1)
        ], 4),
        createElementVNode("div", {
          class: "ch-nps-remind-container",
          style: normalizeStyle($setup.newLocationClass.includes("middle") ? "padding:14px 35px;" : _ctx.carouselOptions && _ctx.carouselOptions.dataList && _ctx.carouselOptions.dataList.length === 0 ? "padding: 6px 20px!important" : "padding:10px 20px")
        }, [
          createElementVNode("div", _hoisted_4, [
            createElementVNode("div", {
              class: normalizeClass(["ch-nps-main", { "click-ch-nps-main": _ctx.carouselOptions.category === "video" }])
            }, [
              _ctx.carouselOptions && _ctx.carouselOptions.dataList && _ctx.carouselOptions.dataList.length > 1 ? (openBlock(), createBlock(_component_el_carousel, {
                key: 0,
                onChange: _ctx.changeCarousel,
                "initial-index": _ctx.nowIndex,
                interval: _ctx.interval,
                trigger: "click",
                arrow: "always",
                "pause-on-hover": "",
                autoplay: _ctx.autoplay,
                "indicator-position": "none",
                style: normalizeStyle(`${$setup.carouselHeight}`)
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.carouselOptions.dataList, (item, index) => {
                    return openBlock(), createBlock(_component_el_carousel_item, { key: item }, {
                      default: withCtx(() => [
                        _ctx.carouselOptions.category === "image" ? (openBlock(), createElementBlock("img", {
                          key: 0,
                          style: normalizeStyle(item !== void 0 && item.linkUrl ? "cursor: pointer" : ""),
                          src: item.url && item.url,
                          fit: "",
                          onClick: ($event) => _ctx.clickIJumpUrl(item.linkUrl && item.linkUrl)
                        }, null, 12, _hoisted_5)) : (openBlock(), createElementBlock("video", _hoisted_6, [
                          createElementVNode("source", {
                            type: "video/mp4",
                            src: item !== void 0 && item.url && item.url
                          }, null, 8, _hoisted_7),
                          _hoisted_8
                        ]))
                      ]),
                      _: 2
                    }, 1024);
                  }), 128))
                ]),
                _: 1
              }, 8, ["onChange", "initial-index", "interval", "autoplay", "style"])) : createCommentVNode("", true),
              _ctx.carouselOptions && _ctx.carouselOptions.dataList && _ctx.carouselOptions.dataList.length === 1 ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: "ch-nps-single-image",
                style: normalizeStyle(`${$setup.carouselHeight}`)
              }, [
                _ctx.carouselOptions.category === "image" ? (openBlock(), createBlock(_component_el_image, {
                  key: 0,
                  style: normalizeStyle(_ctx.carouselOptions.dataList !== void 0 && _ctx.carouselOptions.dataList[0].linkUrl ? "cursor: pointer" : ""),
                  src: _ctx.carouselOptions.dataList[0].url && _ctx.carouselOptions.dataList[0].url,
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.clickIJumpUrl(_ctx.carouselOptions.dataList[0].linkUrl && _ctx.carouselOptions.dataList[0].linkUrl))
                }, null, 8, ["style", "src"])) : (openBlock(), createElementBlock("video", _hoisted_9, [
                  createElementVNode("source", {
                    type: "video/mp4",
                    src: _ctx.carouselOptions.dataList[0].url
                  }, null, 8, _hoisted_10),
                  _hoisted_11
                ]))
              ], 4)) : createCommentVNode("", true),
              _ctx.textOptions ? (openBlock(), createElementBlock("div", {
                key: 2,
                class: "ch-nps-text-content",
                style: normalizeStyle(_ctx.carouselOptions && _ctx.carouselOptions.dataList && _ctx.carouselOptions.dataList.length > 0 ? "" : "margin-top:0px!important;")
              }, [
                createElementVNode("span", { innerHTML: _ctx.textOptions }, null, 8, _hoisted_12)
              ], 4)) : createCommentVNode("", true)
            ], 2)
          ]),
          _ctx.btnOptions && _ctx.btnOptions.btnText ? (openBlock(), createElementBlock("div", _hoisted_13, [
            createVNode(_component_awsui_button, {
              onClick: _cache[1] || (_cache[1] = ($event) => _ctx.handleViewMore(_ctx.btnOptions.btnUrl)),
              type: "primary",
              class: "jump-btn",
              style: normalizeStyle($setup.newBtnWidth)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.btnOptions.btnText), 1)
              ]),
              _: 1
            }, 8, ["style"])
          ])) : createCommentVNode("", true)
        ], 4)
      ]),
      _: 1
    }, 8, ["class", "onOpened", "onClose", "modelValue"])
  ]);
}
var RemindDialog = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-700e0e8d"]]);
const _sfc_main = {
  name: "NPS",
  components: { SurveyDialog, RemindDialog },
  props: {
    npsCode: {
      type: String,
      default: ""
    }
  },
  setup(props, context) {
    const { proxy: $this, appContext } = getCurrentInstance();
    let state = reactive({
      remindVisible: false,
      surveyVisible: false,
      remindData: "",
      surveyData: "",
      storageCode: ""
    });
    const methods = {
      dataOptions(code) {
        if (window.npsAPI.getSolutionByNpsCode) {
          return window.npsAPI.getSolutionByNpsCode(code);
        } else {
          return {
            ok: false
          };
        }
      },
      updateSurveyVisible: (val) => {
        state.surveyVisible = val;
      },
      updateRemindVisible: (val) => {
        state.remindVisible = val;
      },
      getBrowserName: () => {
        let UserAgent = navigator.userAgent.toLowerCase();
        if (window.ActiveXObject || "ActiveXObject" in window) {
          return "IE";
        }
        if (UserAgent.indexOf("chrome") > -1 && UserAgent.indexOf("safari") > -1) {
          return "Chrome";
        }
        if (UserAgent.indexOf("firefox") > -1) {
          return "Firefox";
        }
        if (UserAgent.indexOf("opera") > -1) {
          return "Opera";
        }
        if (UserAgent.indexOf("safari") > -1 && UserAgent.indexOf("chrome") == -1) {
          return "Safari";
        }
        if (UserAgent.indexOf("edge") > -1) {
          return "Edge";
        }
        if (/qqbrowser/.test(UserAgent)) {
          return "QQBrowser";
        }
        if (/MicroMessenger/i.test(UserAgent)) {
          return "WeixinBrowser";
        }
      },
      getBrowserVersion: (browserName) => {
        let UserAgent = navigator.userAgent.toLowerCase();
        let versions = "";
        if (browserName == "IE") {
          versions = UserAgent.match(/(msie\s|trident.*rv:)([\w.]+)/)[2];
        } else if (browserName == "Chrome") {
          for (let mt in navigator.mimeTypes) {
            if (navigator.mimeTypes[mt]["type"] == "application/360softmgrplugin") {
              browserName = "360";
            }
          }
          versions = UserAgent.match(/chrome\/([\d.]+)/)[1];
        } else if (browserName == "Firefox") {
          versions = UserAgent.match(/firefox\/([\d.]+)/)[1];
        } else if (browserName == "Opera") {
          versions = UserAgent.match(/opera\/([\d.]+)/)[1];
        } else if (browserName == "Safari") {
          versions = UserAgent.match(/version\/([\d.]+)/)[1];
        } else if (browserName == "Edge") {
          versions = UserAgent.match(/edge\/([\d.]+)/)[1];
        } else if (browserName == "QQBrowser") {
          versions = UserAgent.match(/qqbrowser\/([\d.]+)/)[1];
        }
        return versions;
      },
      getNpsDateOption(npsCode) {
        let nps = window.npsAPI.changeNPSObj();
        console.log("1\u6B65\u9AA4");
        if (npsCode == void 0 || npsCode == "") {
          return;
        }
        console.log("2\u6B65\u9AA4");
        console.log(nps, "\u83B7\u53D6\u7684nps");
        if (nps !== void 0) {
          console.log("3\u6B65\u9AA4");
          let browser2 = methods.getBrowserName;
          let browserVer = methods.getBrowserVersion(browser2);
          let params = {
            npsCode,
            traceId: nps.traceId,
            tenantId: nps.tenantId,
            platform: nps.platform,
            ver: nps.ver,
            biz: nps.biz,
            userId: nps.userId,
            userName: nps.userName,
            org: nps.org,
            browser: browser2,
            browserVer,
            device: "pc"
          };
          console.log("4\u6B65\u9AA4");
          if ($this.awsuiTools.isNull(params.npsCode) || $this.awsuiTools.isNull(params.traceId) || $this.awsuiTools.isNull(params.tenantId)) {
            console.log("\u524D\u7AEF\u53C2\u6570\u8BF7\u6C42\u5F02\u5E38---\u8BF7\u6C42\u505C\u6B62", params);
            return;
          }
          let baseUrl = window.npsAPI.baseUrl;
          console.log("5\u6B65\u9AA4");
          if ($this.awsuiTools.isNull(baseUrl)) {
            console.log("\u8BF7\u6C42\u5F02\u5E38---\u8BF7\u6C42\u505C\u6B62 baseUrl=", baseUrl);
            return;
          }
          console.log("6\u6B65\u9AA4");
          axios.post(baseUrl + "/query/nps/program", params).then((res) => {
            console.log("7\u6B65\u9AA4", res);
            if (res.status == 200) {
              let data = res.data;
              console.log(data, "nps\u8FD4\u56DE\u6570\u636E");
              if (data.data.traceType === "2" && data.data.npsSolution) {
                state.remindData = JSON.stringify(data.data.npsSolution);
                state.remindVisible = true;
              } else if (data.data.traceType === "1" && data.data.npsSolution) {
                state.surveyVisible = true;
                state.surveyData = JSON.stringify(data.data.npsSolution);
              }
            }
          }).catch((error) => {
            console.log(error);
          });
        }
      }
    };
    watch(() => props.npsCode, (newVal) => {
      console.log(newVal, "\u76D1\u542C\u5230\u4E86\u65B0code");
      if (newVal == null || newVal === "" || window.npsAPI == null) {
        return false;
      }
      state.storageCode = newVal;
      methods.getNpsDateOption(newVal);
    }, {
      immediate: true,
      deep: true
    });
    return __spreadValues(__spreadValues({}, toRefs(state)), toRefs(methods));
  }
};
const _hoisted_1 = { class: "nps" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SurveyDialog = resolveComponent("SurveyDialog");
  const _component_RemindDialog = resolveComponent("RemindDialog");
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_SurveyDialog, {
      ref: "surveyDialogRef",
      surveyVisible: _ctx.surveyVisible,
      formData: _ctx.surveyData,
      code: _ctx.storageCode,
      onUpdateSurveyVisible: _ctx.updateSurveyVisible
    }, null, 8, ["surveyVisible", "formData", "code", "onUpdateSurveyVisible"]),
    createVNode(_component_RemindDialog, {
      ref: "remindDialogRef",
      remindVisible: _ctx.remindVisible,
      optionsData: _ctx.remindData,
      code: _ctx.storageCode,
      onUpdateRemindVisible: _ctx.updateRemindVisible
    }, null, 8, ["remindVisible", "optionsData", "code", "onUpdateRemindVisible"])
  ]);
}
var NPS = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-5719e0a3"]]);
NPS.install = (app) => {
  if (!window.npsAPI) {
    app.config.globalProperties.awsuiTools.loadJS(app.config.globalProperties.awsuiTools.buildReleasePath("commons/js/nps/nps-common.js"), () => {
      app.config.globalProperties.npsAPI = window.npsAPI;
    });
    app.config.globalProperties.awsuiTools.loadJS(app.config.globalProperties.awsuiTools.buildReleasePath("commons/js/util/Base64.js"), () => {
    });
  }
  store.registerModule("publishModel", modules);
  app.component(NPS.name, NPS).use(store);
};
export { NPS as default };
