// src/hooks/usePrecos.js
import { useEffect, useMemo, useState } from 'react';

export function usePrecos(catalogo) {
  const [precos, setPrecos] = useState(null);

  useEffect(() => {
    fetch('/precos.json', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(dados => setPrecos(dados))
      .catch(() => setPrecos(null)); // sem JSON, usa os valores do catálogo
  }, []);

  const catalogoComPrecos = useMemo(
    () =>
      catalogo.map(item => {
        const preco = precos?.itens?.[item.id]?.preco;
        return preco > 0 ? { ...item, defaultPrice: preco } : item;
      }),
    [catalogo, precos]
  );

  return {
    catalogo: catalogoComPrecos,
    atualizadoEm: precos?.atualizado_em ?? null,
  };
}
