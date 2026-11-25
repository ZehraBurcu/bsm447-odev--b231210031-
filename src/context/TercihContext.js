// Detay ve Tercih listem ekranlarının paylaştığı tercih listesi.
import { createContext, useContext, useEffect, useState } from "react";
import { getTercihler, saveTercihler } from "../services/tercihStorage";

const TercihContext = createContext(null);

export function TercihProvider({ children }) {
  const [tercihler, setTercihler] = useState([]);

  // Uygulama açılınca kayıtlı tercihleri telefondan oku.
  useEffect(() => {
    getTercihler().then(setTercihler);
  }, []);

  // State'i ve depoyu birlikte güncelleyen yardımcı.
  const guncelle = (yeniListe) => {
    setTercihler(yeniListe);
    saveTercihler(yeniListe);
  };

  const ekle = (universite) => {
    if (kayitliMi(universite.name)) return;
    guncelle([...tercihler, universite]);
  };

  const cikar = (name) => {
    guncelle(tercihler.filter((u) => u.name !== name));
  };

  const kayitliMi = (name) => tercihler.some((u) => u.name === name);

  return (
    <TercihContext.Provider value={{ tercihler, ekle, cikar, kayitliMi }}>
      {children}
    </TercihContext.Provider>
  );
}

export function useTercihler() {
  return useContext(TercihContext);
}
