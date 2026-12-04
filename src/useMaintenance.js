import { useEffect, useState } from "react";
import axios from "axios";
import getEnvironment from "./getenvironment";

// What to do when the maintenance endpoint can't be reached or returns an
// error: true keeps the site in maintenance, false shows the normal site.
const FALLBACK_ENABLED = true;

// Preview access while the site is under maintenance. Either arrives in the
// address once and is then remembered in this browser:
//   ?preview=<key>          the shareable preview link from the admin panel
//   ?preview_token=<token>  handed back by XCEED after an admin / the event
//                           manager signs in ("Login to XCEED")
const PREVIEW_PARAMS = { preview: "previewKey", preview_token: "previewToken" };
const storageKey = (confid) => `mac-preview:${confid}`;

const readStored = (confid) => {
  try {
    return JSON.parse(localStorage.getItem(storageKey(confid)) || "{}") || {};
  } catch {
    return {};
  }
};
const writeStored = (confid, value) => {
  try {
    if (value && Object.keys(value).length) localStorage.setItem(storageKey(confid), JSON.stringify(value));
    else localStorage.removeItem(storageKey(confid));
  } catch {
    /* storage blocked: the preview lasts until the page is reloaded */
  }
};

// Takes preview credentials out of the address (so they aren't bookmarked
// or shared by accident) and merges them with what this browser remembers.
function collectPreviewAccess(confid) {
  const access = readStored(confid);
  const url = new URL(window.location.href);
  let changed = false;
  Object.entries(PREVIEW_PARAMS).forEach(([param, field]) => {
    const value = url.searchParams.get(param);
    if (value) {
      access[field] = value;
      url.searchParams.delete(param);
      changed = true;
    }
  });
  if (changed) {
    writeStored(confid, access);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }
  return access;
}

// Stops previewing in this browser and shows the site as visitors see it.
// The XCEED session (if the browser sends it) is also ignored for the rest
// of this tab's life, so a signed-in event manager can leave the preview too.
const OFF_KEY = (confid) => `mac-preview-off:${confid}`;
export function exitPreview(confid) {
  writeStored(confid, null);
  try {
    sessionStorage.setItem(OFF_KEY(confid), "1");
  } catch {
    /* ignore */
  }
  window.location.reload();
}
const previewTurnedOff = (confid) => {
  try {
    return sessionStorage.getItem(OFF_KEY(confid)) === "1";
  } catch {
    return false;
  }
};

// Fetches maintenance status for a conference from the backend:
//   GET {apiUrl}/conferencemodule/maintenance/public/{confid}
// Expected response:
//   { enabled, maintenance, preview, name, subtitle, message }
// `preview` ("link" / "login") means maintenance is on but this browser may
// see the site anyway; `enabled` is then false.
export default function useMaintenance(confid) {
  const [state, setState] = useState({ loading: true, enabled: false, preview: null, content: {} });

  useEffect(() => {
    let cancelled = false;
    const access = collectPreviewAccess(confid);
    // A fresh preview link / login turns previewing back on.
    if (access.previewKey || access.previewToken) {
      try {
        sessionStorage.removeItem(OFF_KEY(confid));
      } catch {
        /* ignore */
      }
    }
    const off = previewTurnedOff(confid);
    const params = {};
    if (access.previewKey) params.preview = access.previewKey;
    if (access.previewToken) params.preview_token = access.previewToken;

    getEnvironment()
      .then((apiUrl) =>
        axios.get(`${apiUrl}/conferencemodule/maintenance/public/${confid}`, {
          params,
          withCredentials: !off,
        })
      )
      .then((res) => {
        if (cancelled) return;
        const data = res.data?.data ?? res.data ?? {};
        // Credentials that no longer work (expired, link replaced) are
        // forgotten; while the site is live there is nothing to check them against.
        if (Object.keys(params).length && data.maintenance === true && !data.preview) writeStored(confid, null);
        setState({
          loading: false,
          enabled: data.enabled === true,
          preview: data.enabled !== true && data.maintenance === true ? data.preview || null : null,
          content: data,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setState({ loading: false, enabled: FALLBACK_ENABLED, preview: null, content: {} });
      });

    return () => {
      cancelled = true;
    };
  }, [confid]);

  return state;
}
