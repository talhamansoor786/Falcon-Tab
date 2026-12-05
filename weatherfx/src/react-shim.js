/**
 * Minimal React shim for the weatherfx canvas components.
 *
 * The vendored components (weatherfx/vendor/components/*.tsx) only use
 * useRef + useEffect and render a single fixed-position DOM subtree, so a
 * real React runtime is unnecessary. This shim implements just enough:
 *
 *  - createElement  -> real DOM element (className/style/attrs/refs)
 *  - useRef         -> plain ref object
 *  - useEffect      -> queued; run once after the node is mounted
 *  - useState       -> plain value (props never change after mount; the
 *                      scene API destroys + recreates scenes on changes)
 *
 * Props are treated as immutable: a scene is mounted once with fixed props.
 * If props must change, the caller destroys the scene and creates a new one.
 */

let pendingEffects = [];

export function useRef(initial) {
  return { current: initial };
}

export function useState(initial) {
  const value = typeof initial === 'function' ? initial() : initial;
  // Setter is a no-op: with static props no re-render ever happens.
  return [value, function () {}];
}

export function useEffect(fn) {
  pendingEffects.push(fn);
}

export function useCallback(fn) {
  return fn;
}

export function useMemo(factory) {
  return factory();
}

function applyProps(el, props) {
  if (!props) return;
  for (const key of Object.keys(props)) {
    const value = props[key];
    if (key === 'children' || key === 'key') continue;
    if (key === 'className') {
      if (value != null) el.setAttribute('class', value);
    } else if (key === 'style' && value && typeof value === 'object') {
      Object.assign(el.style, value);
    } else if (key === 'ref') {
      if (typeof value === 'function') value(el);
      else if (value && typeof value === 'object') value.current = el;
    } else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (value === true) {
      el.setAttribute(key, '');
    } else if (value !== false && value != null) {
      el.setAttribute(key, String(value));
    }
  }
}

function appendChildren(el, children) {
  for (const child of children) {
    if (child == null || child === false || child === true) continue;
    if (Array.isArray(child)) {
      appendChildren(el, child);
    } else if (typeof child === 'string' || typeof child === 'number') {
      el.appendChild(document.createTextNode(String(child)));
    } else {
      el.appendChild(child);
    }
  }
}

export function createElement(type, props, ...children) {
  // Fragment: return a DocumentFragment holding the children.
  if (type === Fragment || type == null) {
    const frag = document.createDocumentFragment();
    appendChildren(frag, children);
    return frag;
  }
  const el = document.createElement(type);
  applyProps(el, props);
  appendChildren(el, children);
  return el;
}

export const Fragment = Symbol.for('react.fragment');

/**
 * Mount a component function with static props.
 * Returns { node, nodes, destroy }.
 */
export function mountComponent(Component, props) {
  pendingEffects = [];
  const node = Component(props);
  const effects = pendingEffects;
  pendingEffects = [];
  const cleanups = [];
  for (const effect of effects) {
    const cleanup = effect();
    if (typeof cleanup === 'function') cleanups.push(cleanup);
  }
  // Fragments: capture the top-level nodes before appending moves them out.
  const nodes = node instanceof DocumentFragment ? Array.from(node.childNodes) : [node];
  return {
    node,
    nodes,
    destroy() {
      for (const cleanup of cleanups) {
        try { cleanup(); } catch { /* keep destroying */ }
      }
      // Explicitly release WebGL contexts so rapid scene switches (weather
      // condition changes) never exhaust the browser's context budget.
      for (const n of nodes) {
        if (n && n.querySelectorAll) {
          n.querySelectorAll('canvas').forEach((canvas) => {
            try {
              const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
              if (gl && gl.getExtension) {
                gl.getExtension('WEBGL_lose_context')?.loseContext();
              }
            } catch { /* best effort */ }
          });
        }
        if (n && n.parentNode) n.parentNode.removeChild(n);
      }
    },
  };
}

const React = { createElement, Fragment, useRef, useState, useEffect, useCallback, useMemo };
export default React;
