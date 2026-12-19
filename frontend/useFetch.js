import { useEffect, useState } from "react";
import { api } from "../api";

// Mengambil data dari API: { data, loading, error }
export default function useFetch(path, fallback = []) {
  const [state, setState] = useState({ data: fallback, loading: true, error: "" });

  useEffect(() => {
    let alive = true;
    api(path)
      .then((data) => alive && setState({ data, loading: false, error: "" }))
      .catch((err) => alive && setState({ data: fallback, loading: false, error: err.message }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return state;
}

export function formatTanggal(iso) {
  if (!iso) return "-";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}