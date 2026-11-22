// Liste ekranının veri durumunu yöneten özel hook.
// Veri yalnızca bir kez (ekran ilk açıldığında) çekilir ve state'te tutulur.
import { useCallback, useEffect, useState } from "react";
import { fetchTurkishUniversities } from "../services/universityApi";

export default function useUniversities() {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTurkishUniversities();
      setUniversities(data);
    } catch (e) {
      setError("Veri alınamadı. İnternet bağlantını kontrol et.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { universities, loading, error, reload: load };
}
