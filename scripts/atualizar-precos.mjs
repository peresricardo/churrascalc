import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { INITIAL_CATALOG } from '../src/data/catalogo.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = join(ROOT, 'public', 'precos.json');
const MAPA = JSON.parse(readFileSync(join(ROOT, 'scripts', 'mapeamento.json'), 'utf8'));

const BASE = 'https://www.swift.com.br';
const CEP = (process.env.SWIFT_CEP || '05641000').replace(/\D/g, '');
const DRY_RUN = process.argv.includes('--dry-run');
const HEADERS = {
  'User-Agent': 'ChurrasCalc-atualizador/1.0 (contato: SEU_EMAIL@exemplo.com)',
  Accept: 'application/json',
};

async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { ...HEADERS, ...(options.headers || {}) },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Busca SKU e vendedor a partir do slug do produto
async function buscarProduto(slug) {
  const dados = await fetchJson(`${BASE}/api/catalog_system/pub/products/search/${slug}/p`);
  const item = dados?.[0]?.items?.[0];
  const seller = item?.sellers?.[0];
  if (!item || !seller) throw new Error('produto não encontrado');
  return { skuId: item.itemId, sellerId: seller.sellerId };
}

// Preço cheio, considerando o CEP (valores em centavos na API)
async function precoNoCep(skuId, sellerId) {
  const dados = await fetchJson(`${BASE}/api/checkout/pub/orderForms/simulation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: [{ id: skuId, quantity: 1, seller: sellerId }],
      country: 'BRA',
      postalCode: CEP,
    }),
  });
  const item = dados?.items?.[0];
  const centavos = item?.price ?? item?.sellingPrice;
  if (!centavos) throw new Error(`sem preço para o CEP ${CEP}`);
  return centavos / 100;
}

function converter(reais, mapa) {
  if (mapa.tipo === 'embalagem') return reais / (mapa.gramas / 1000); // catálogo em kg
  return reais; // 'kg' e 'pacote' já estão na unidade do catálogo
}

const anterior = existsSync(SAIDA) ? JSON.parse(readFileSync(SAIDA, 'utf8')) : { itens: {} };
const novo = { atualizado_em: new Date().toISOString(), cep: CEP, itens: {} };
const falhas = [];
let atualizados = 0;

for (const item of INITIAL_CATALOG) {
  const antigo = anterior.itens?.[item.id];
  const mapa = MAPA[item.id];

  if (!mapa) {
    // Sem mapeamento: mantém o preço já salvo ou o padrão do catálogo
    novo.itens[item.id] = {
      preco: antigo?.preco ?? item.defaultPrice,
      unidade: item.unit,
      fonte: 'manual',
    };
    continue;
  }

  try {
    const { skuId, sellerId } = await buscarProduto(mapa.slug);
    const reais = await precoNoCep(skuId, sellerId);
    const preco = Math.round(converter(reais, mapa) * 100) / 100;
    novo.itens[item.id] = { preco, unidade: item.unit, fonte: 'swift' };
    atualizados++;
    console.log(`${item.id}: R$ ${preco.toFixed(2)}/${item.unit}`);
  } catch (err) {
    falhas.push(item.id);
    novo.itens[item.id] = antigo ?? { preco: item.defaultPrice, unidade: item.unit, fonte: 'fallback' };
    console.warn(`${item.id}: ${err.message}`);
  }

  await new Promise(r => setTimeout(r, 1000)); // pausa entre requisições
}

const totalMapeados = Object.keys(MAPA).length;
if (falhas.length > totalMapeados / 2) {
  console.error(`Falhas demais (${falhas.length}/${totalMapeados}). JSON não foi gravado.`);
  process.exit(1);
}

if (DRY_RUN) {
  console.log('Dry-run: nada foi gravado.');
  process.exit(0);
}

writeFileSync(SAIDA, JSON.stringify(novo, null, 2) + '\n');
console.log(`OK: ${atualizados} pela Swift, ${falhas.length} com falha, demais manuais.`);
