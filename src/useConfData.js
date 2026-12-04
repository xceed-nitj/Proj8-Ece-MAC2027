import { useEffect, useState } from "react";
import axios from "axios";
import getEnvironment from "./getenvironment";

// Shared, cached GETs against the AMS conference module so the header, hero,
// home page and footer can all read the same data with one request each.
const cache = new Map();

export function resolveAsset(link, apiUrl) {
  if (!link) return "";
  if (/^https?:\/\//i.test(link)) return link;
  return `${apiUrl || ""}${link.startsWith("/") ? "" : "/"}${link}`;
}

function fetchCached(path) {
  if (!cache.has(path)) {
    const p = getEnvironment()
      .then((apiUrl) =>
        axios
          .get(`${apiUrl}/conferencemodule/${path}`, { withCredentials: true })
          .then((res) => ({ apiUrl, data: res.data }))
      )
      .catch((err) => {
        cache.delete(path); // allow a retry on the next mount
        throw err;
      });
    cache.set(path, p);
  }
  return cache.get(path);
}

// path: e.g. `home/conf/${confid}`. Returns { loading, data, apiUrl, error }.
export default function useConfData(path) {
  const [state, setState] = useState({ loading: true, data: null, apiUrl: null, error: null });

  useEffect(() => {
    if (!path) return;
    let cancelled = false;
    fetchCached(path)
      .then(({ apiUrl, data }) => {
        if (!cancelled) setState({ loading: false, data, apiUrl, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ loading: false, data: null, apiUrl: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return state;
}
