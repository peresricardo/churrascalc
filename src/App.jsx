import React, { useState, useMemo } from 'react';
import {
  Flame,
  Users,
  Clock,
  Beef,
  Drumstick,
  Utensils,
  Beer,
  Package,
  DollarSign,
  Copy,
  Check,
  Printer,
  RotateCcw,
  Plus,
  Minus,
  Sparkles,
  ShoppingBag,
  ChefHat,
  Carrot,
  CupSoda
} from 'lucide-react';

/**
 * DADOS E CONSTANTES DO CHURRASCO
 * Consumo base referencial para um evento padrão de 4 horas.
 */
const BASE_CONSUMPTION = {
  bovina: { man: 0.1, woman: 0.1, child: 0.15 }, // kg por pessoa (4h)
  suino: { man: 0.15, woman: 0.15, child: 0.1 }, // kg por pessoa (4h)
  aves: { man: 0.10, woman: 0.15, child: 0.1 }, // kg por pessoa (4h)
  vegetariano: { man: 0.15, woman: 0.15, child: 0.1 }, // kg por pessoa (4h)
  acompanhamento: { man: 0.2, woman: 0.18, child: 0.1 }, // kg/equiv por pessoa (4h)
  cerveja: { man: 1.0, woman: 1.0, child: 0 }, // Litros por adulto (4h)
  naoAlcoolico: { man: 0.6, woman: 0.8, child: 0.6 }, // Litros por pessoa (4h)
};

// Catálogo inicial de itens com preços médios (R$) e unidades práticas
const INITIAL_CATALOG = [
  // Carnes Bovinas
  {
    id: 'alcatra',
    name: 'Alcatra',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 46.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Versátil e muito macia'
  },
  {
    id: 'assadotira',
    name: 'Assado de Tira',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 39.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Corte transversal saboroso'
  },
  {
    id: 'bananinha',
    name: 'Bananinha',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 53.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Marmoreio alto e muito sabor'
  },
  {
    id: 'ancho',
    name: 'Bife Ancho (Filé de Costela)',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 68.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Marmoreio alto e muito sabor'
  },
  {
    id: 'contrafile',
    name: 'Contrafilé',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 49.90,
    weightPerUnit: 1,
    selected: true,
    weightFactor: 1.0,
    tip: 'Macio e suculento'
  },
  {
    id: 'costela',
    name: 'Costela Bovina',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 34.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.3,
    tip: 'Inclui margem para o osso'
  },
  {
    id: 'cupim',
    name: 'Cupim',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 38.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.15,
    tip: 'Assar lentamente no papel alumínio'
  },
  {
    id: 'denver',
    name: 'Denver',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 134.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Corte nobre ultra macio'
  },
  {
    id: 'flatiron',
    name: 'Flat Iron',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 89.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Suculência intensa'
  },
  {
    id: 'fraldinha',
    name: 'Fraldinha',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 42.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Ótima para assar inteira'
  },
  {
    id: 'maminha',
    name: 'Maminha',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 44.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Sabor suave e macia'
  },
  {
    id: 'peito',
    name: 'Peito',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 37.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Sabor suave e marcante'
  },
  {
    id: 'picanha',
    name: 'Picanha',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 79.90,
    weightPerUnit: 1,
    selected: true,
    weightFactor: 1.0,
    tip: 'Corte nobre indispensável'
  },
  {
    id: 'tbone',
    name: 'T-Bone / Prime Rib',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 64.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.25,
    tip: 'Inclui margem para o osso'
  },
  {
    id: 'tomahawk',
    name: 'Tomahawk',
    category: 'bovina',
    unit: 'kg',
    defaultPrice: 135.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.25,
    tip: 'Inclui margem para o osso longo'
  },

  // Suínos
  {
    id: 'linguica',
    name: 'Linguiça Toscana',
    category: 'suino',
    unit: 'kg',
    defaultPrice: 22.90,
    weightPerUnit: 1,
    selected: true,
    weightFactor: 1.0,
    tip: 'Clássica de entrada'
  },
  {
    id: 'costelinha_suina',
    name: 'Costelinha Suína',
    category: 'suino',
    unit: 'kg',
    defaultPrice: 27.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.3,
    tip: 'Excelente com molho barbecue e limão'
  },
  {
    id: 'lombo',
    name: 'Lombo',
    category: 'suino',
    unit: 'kg',
    defaultPrice: 26.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Combina com limão'
  },
  {
    id: 'panceta_suina',
    name: 'Panceta Suína',
    category: 'suino',
    unit: 'kg',
    defaultPrice: 35.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Suculenta e econômica'
  },
  {
    id: 'porchetta_suina',
    name: 'Porchetta Suína',
    category: 'suino',
    unit: 'kg',
    defaultPrice: 42.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Suculenta e econômica'
  },
  {
    id: 'picanha_suina',
    name: 'Picanha Suína',
    category: 'suino',
    unit: 'kg',
    defaultPrice: 29.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Suculenta e econômica'
  },

  // Aves
  {
    id: 'linguica_frango',
    name: 'Linguiça de Frango',
    category: 'aves',
    unit: 'kg',
    defaultPrice: 18.90,
    weightPerUnit: 1,
    selected: true,
    weightFactor: 1.2,
    tip: 'Crocante na brasa'
  },
  {
    id: 'coxinha_asa',
    name: 'Coxinha da Asa',
    category: 'aves',
    unit: 'kg',
    defaultPrice: 18.90,
    weightPerUnit: 1,
    selected: true,
    weightFactor: 1.2,
    tip: 'Crocante na brasa'
  },
  {
    id: 'coracao',
    name: 'Coração de Frango',
    category: 'aves',
    unit: 'kg',
    defaultPrice: 28.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Petisco favorito'
  },
  {
    id: 'peito_frango',
    name: 'Filé de Frango',
    category: 'aves',
    unit: 'kg',
    defaultPrice: 22.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Resseca fácil na grelha'
  },
  {
    id: 'sobrecoxa',
    name: 'Sobrecoxa Desossada',
    category: 'aves',
    unit: 'kg',
    defaultPrice: 21.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.0,
    tip: 'Não resseca fácil na grelha'
  },
  {
    id: 'tulipa',
    name: 'Meio da Asa (Tulipa)',
    category: 'aves',
    unit: 'kg',
    defaultPrice: 24.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'O corte mais suculento da asa'
  },
  // Vegetarianos
  {
    id: 'abobrinha',
    name: 'Abobrinha',
    category: 'vegetariano',
    unit: 'kg',
    defaultPrice: 11.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'Vegetariano/Vegano'
  },
  {
    id: 'berinjela',
    name: 'Berinjela',
    category: 'vegetariano',
    unit: 'kg',
    defaultPrice: 10.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'Vegetariano/Vegano'
  },
  {
    id: 'cebola',
    name: 'Cebola',
    category: 'vegetariano',
    unit: 'kg',
    defaultPrice: 7.50,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'Vegetariano/Vegano'
  },
  {
    id: 'tomate',
    name: 'Tomate',
    category: 'vegetariano',
    unit: 'kg',
    defaultPrice: 23.70,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'Vegetariano/Vegano'
  },
  {
    id: 'tomate_cereja',
    name: 'Tomate Cereja',
    category: 'vegetariano',
    unit: 'kg',
    defaultPrice: 26.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'Vegetariano/Vegano'
  },
  {
    id: 'pimentoes',
    name: 'Pimentões',
    category: 'vegetariano',
    unit: 'kg',
    defaultPrice: 26.90,
    weightPerUnit: 1,
    selected: false,
    weightFactor: 1.2,
    tip: 'Vegetariano/Vegano'
  },

  // Acompanhamentos
  {
    id: 'pao_alho',
    name: 'Pão de Alho (Pct 400g)',
    category: 'acompanhamento',
    unit: 'pct',
    defaultPrice: 14.50,
    weightPerUnit: 0.4,
    selected: true,
    weightFactor: 1.0,
    tip: 'Bandeja com 5 unidades'
  },
  {
    id: 'queijo_coalho',
    name: 'Queijo Coalho (Pct 7 espetos)',
    category: 'acompanhamento',
    unit: 'pct',
    defaultPrice: 24.90,
    weightPerUnit: 0.45,
    selected: true,
    weightFactor: 1.0,
    tip: 'Dourado com orégano ou mel'
  },
  {
    id: 'arroz',
    name: 'Arroz Branco (Cru)',
    category: 'acompanhamento',
    unit: 'kg',
    defaultPrice: 6.50,
    weightPerUnit: 1.0,
    selected: false,
    weightFactor: 0.6,
    tip: 'Rende ~2.5x após cozido'
  },
  {
    id: 'farofa',
    name: 'Farofa Temperada (Pct 500g)',
    category: 'acompanhamento',
    unit: 'pct',
    defaultPrice: 8.90,
    weightPerUnit: 0.5,
    selected: true,
    weightFactor: 1.0,
    tip: 'Essencial para acompanhar'
  },
  {
    id: 'vinagrete',
    name: 'Vinagrete (Tomate/Cebola)',
    category: 'acompanhamento',
    unit: 'kg',
    defaultPrice: 12.00,
    weightPerUnit: 1.0,
    selected: false,
    weightFactor: 1.0,
    tip: 'Refrescância e acidez'
  },
  {
    id: 'salada_maionese',
    name: 'Salada de Maionese',
    category: 'acompanhamento',
    unit: 'kg',
    defaultPrice: 16.50,
    weightPerUnit: 1.0,
    selected: false,
    weightFactor: 1.4,
    tip: 'Essencial para acompanhar'
  },

  // Bebidas
  {
    id: 'cerveja',
    name: 'Cerveja (Lata 350ml)',
    category: 'bebida_alcool',
    unit: 'latas',
    defaultPrice: 4.20,
    litersPerUnit: 0.35,
    selected: true,
    tip: 'Calculado apenas para adultos'
  },
  {
    id: 'refrigerante',
    name: 'Refrigerante (Garrafa 2L)',
    category: 'bebida_nao_alcool',
    unit: 'garrafas 2L',
    defaultPrice: 9.50,
    litersPerUnit: 2.0,
    selected: true,
    tip: 'Normal e Zero'
  },
  {
    id: 'suco',
    name: 'Suco Natural / Caixa (1L)',
    category: 'bebida_nao_alcool',
    unit: 'caixas 1L',
    defaultPrice: 8.50,
    litersPerUnit: 1.0,
    selected: false,
    tip: 'Ótimo para crianças'
  },
  {
    id: 'agua',
    name: 'Água Mineral (Garrafa 1.5L)',
    category: 'bebida_nao_alcool',
    unit: 'garrafas 1.5L',
    defaultPrice: 3.50,
    litersPerUnit: 1.5,
    selected: true,
    tip: 'Hidratação essencial'
  },

  // Suprimentos Extras
  {
    id: 'carvao',
    name: 'Carvão Vegetal (Saco 5kg)',
    category: 'suprimento',
    unit: 'sacos 5kg',
    defaultPrice: 24.00,
    selected: false,
    tip: '~1.2kg de carvão por kg de carne'
  },
  {
    id: 'sal_grosso',
    name: 'Sal Grosso / Parrilla (1kg)',
    category: 'suprimento',
    unit: 'pct 1kg',
    defaultPrice: 5.50,
    selected: false,
    tip: 'Tempero base das carnes'
  },
  {
    id: 'gelo',
    name: 'Gelo Filtrado (Saco 5kg)',
    category: 'suprimento',
    unit: 'sacos 5kg',
    defaultPrice: 14.00,
    selected: false,
    tip: 'Para manter as bebidas trincando'
  },
  {
    id: 'descartaveis',
    name: 'Kit Descartáveis (Pratos/Copos/Guardanapos)',
    category: 'suprimento',
    unit: 'kits',
    defaultPrice: 28.00,
    selected: false,
    tip: '1 kit completo a cada 12 pessoas'
  }
];

const DURATIONS = [
  { hours: 4, label: '4 Horas', desc: 'Churrasco padrão', multiplier: 1.0 },
  { hours: 6, label: '6 Horas', desc: 'Tarde inteira', multiplier: 1.35 },
  { hours: 8, label: '8 Horas', desc: 'Dia todo / Festa', multiplier: 1.65 },
];

export default function App() {
  const [men, setMen] = useState(2);
  const [women, setWomen] = useState(2);
  const [children, setChildren] = useState(0);
  const [duration, setDuration] = useState(4);

  const [items, setItems] = useState(() =>
    INITIAL_CATALOG.map(item => ({ ...item, price: item.defaultPrice }))
  );

  const [showPrices, setShowPrices] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const durationMultiplier = useMemo(() => {
    const found = DURATIONS.find(d => d.hours === duration);
    return found ? found.multiplier : 1.0;
  }, [duration]);

  const totalGuests = men + women + children;
  const totalAdults = men + women;

  const toggleItem = (id) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const updateItemPrice = (id, newPrice) => {
    const parsed = parseFloat(newPrice);
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, price: isNaN(parsed) || parsed < 0 ? 0 : parsed }
          : item
      )
    );
  };

  const handleReset = () => {
    setMen(2);
    setWomen(2);
    setChildren(0);
    setDuration(4);
    setItems(INITIAL_CATALOG.map(item => ({ ...item, price: item.defaultPrice })));
  };

  const applyPreset = (type) => {
    if (type === 'casal') {
      setMen(2); setWomen(2); setChildren(0); setDuration(4);
    } else if (type === 'familia') {
      setMen(6); setWomen(6); setChildren(4); setDuration(6);
    } else if (type === 'galera') {
      setMen(12); setWomen(10); setChildren(2); setDuration(8);
    }
  };

  // Motor principal de cálculo proporcional
  const calculation = useMemo(() => {
    if (totalGuests === 0) {
      return {
        results: [],
        totalMeatKg: 0,
        totalCarnes: 0,
        totalBebidas: 0,
        totalCervejas: 0,
        totalCost: 0,
        costPerAdult: 0,
        grouped: { carnes: [], vegetariano: [], acompanhamentos: [], bebidas: [], suprimentos: [] }
      };
    }

    const selectedItems = items.filter(i => i.selected);

    // 1. Cotas totais brutas ajustadas pela duração
    const totalBovinaKg =
      (men * BASE_CONSUMPTION.bovina.man +
        women * BASE_CONSUMPTION.bovina.woman +
        children * BASE_CONSUMPTION.bovina.child) *
      durationMultiplier;

    const totalSuinoKg =
      (men * BASE_CONSUMPTION.suino.man +
        women * BASE_CONSUMPTION.suino.woman +
        children * BASE_CONSUMPTION.suino.child) *
      durationMultiplier;

    const totalAvesKg =
      (men * BASE_CONSUMPTION.aves.man +
        women * BASE_CONSUMPTION.aves.woman +
        children * BASE_CONSUMPTION.aves.child) *
      durationMultiplier;

    const totalVegetarianoKg =
      (men * BASE_CONSUMPTION.vegetariano.man +
        women * BASE_CONSUMPTION.vegetariano.woman +
        children * BASE_CONSUMPTION.vegetariano.child) *
      durationMultiplier;

      const totalAcompKg =
      (men * BASE_CONSUMPTION.acompanhamento.man +
        women * BASE_CONSUMPTION.acompanhamento.woman +
        children * BASE_CONSUMPTION.acompanhamento.child) *
      durationMultiplier;

    const totalCervejaLiters =
      (men * BASE_CONSUMPTION.cerveja.man +
        women * BASE_CONSUMPTION.cerveja.woman) *
      durationMultiplier;

    const totalNaoAlcoolLiters =
      (men * BASE_CONSUMPTION.naoAlcoolico.man +
        women * BASE_CONSUMPTION.naoAlcoolico.woman +
        children * BASE_CONSUMPTION.naoAlcoolico.child) *
      durationMultiplier;

    // Contagem de itens selecionados por subcategoria
    const bovinaItems = selectedItems.filter(i => i.category === 'bovina');
    const suinoItems = selectedItems.filter(i => i.category === 'suino');
    const avesItems = selectedItems.filter(i => i.category === 'aves');
    const vegetarianoItems = selectedItems.filter(i => i.category === 'vegetariano');
    const acompItems = selectedItems.filter(i => i.category === 'acompanhamento');
    const cervejaItems = selectedItems.filter(i => i.category === 'bebida_alcool');
    const naoAlcoolItems = selectedItems.filter(i => i.category === 'bebida_nao_alcool');

    // Redistribuição inteligente caso alguma categoria de carne não seja selecionada
    const missingMeatKg =
      (bovinaItems.length === 0 ? totalBovinaKg : 0) +
      (suinoItems.length === 0 ? totalSuinoKg : 0) +
      (vegetarianoItems.length === 0 ? totalVegetarianoKg : 0) +
      (avesItems.length === 0 ? totalAvesKg : 0);

    const activeMeatBaseKg =
      (bovinaItems.length > 0 ? totalBovinaKg : 0) +
      (suinoItems.length > 0 ? totalSuinoKg : 0) +
      (vegetarianoItems.length > 0 ? totalVegetarianoKg : 0) +
      (avesItems.length > 0 ? totalAvesKg : 0);

    const redistributionFactor =
      activeMeatBaseKg > 0 ? (activeMeatBaseKg + missingMeatKg * 0.8) / activeMeatBaseKg : 0;

    const effectiveBovinaKg = bovinaItems.length > 0 ? totalBovinaKg * redistributionFactor : 0;
    const effectiveSuinoKg = suinoItems.length > 0 ? totalSuinoKg * redistributionFactor : 0;
    const effectiveAvesKg = avesItems.length > 0 ? totalAvesKg * redistributionFactor : 0;
    const effectiveVegetarianoKg = vegetarianoItems.length > 0 ? totalVegetarianoKg * redistributionFactor : 0;

    let calculatedList = [];
    let accumulatedMeatKg = 0;

    // Processar Bovinas
    bovinaItems.forEach(item => {
      const shareKg = (effectiveBovinaKg / bovinaItems.length) * (item.weightFactor || 1);
      const roundedQty = Math.max(0.3, Math.ceil(shareKg * 10) / 10);
      accumulatedMeatKg += roundedQty;
      calculatedList.push({
        ...item,
        group: 'carnes',
        quantity: roundedQty,
        displayQty: roundedQty >= 1 ? `${roundedQty.toFixed(1).replace('.0', '')} kg` : `${Math.round(roundedQty * 1000)} g`,
        subtotal: roundedQty * item.price
      });
    });

    // Processar Suínos
    suinoItems.forEach(item => {
      const shareKg = (effectiveSuinoKg / suinoItems.length) * (item.weightFactor || 1);
      const roundedQty = Math.max(0.3, Math.ceil(shareKg * 10) / 10);
      accumulatedMeatKg += roundedQty;
      calculatedList.push({
        ...item,
        group: 'carnes',
        quantity: roundedQty,
        displayQty: roundedQty >= 1 ? `${roundedQty.toFixed(1).replace('.0', '')} kg` : `${Math.round(roundedQty * 1000)} g`,
        subtotal: roundedQty * item.price
      });
    });

    // Processar Aves
    avesItems.forEach(item => {
      const shareKg = (effectiveAvesKg / avesItems.length) * (item.weightFactor || 1);
      const roundedQty = Math.max(0.3, Math.ceil(shareKg * 10) / 10);
      accumulatedMeatKg += roundedQty;
      calculatedList.push({
        ...item,
        group: 'carnes',
        quantity: roundedQty,
        displayQty: roundedQty >= 1 ? `${roundedQty.toFixed(1).replace('.0', '')} kg` : `${Math.round(roundedQty * 1000)} g`,
        subtotal: roundedQty * item.price
      });
    });

    // Processar Vegetariano
    vegetarianoItems.forEach(item => {
      const shareKg = (effectiveVegetarianoKg / vegetarianoItems.length) * (item.weightFactor || 1);
      const roundedQty = Math.max(0.3, Math.ceil(shareKg * 10) / 10);
      accumulatedMeatKg += roundedQty;
      calculatedList.push({
        ...item,
        group: 'vegetariano',
        quantity: roundedQty,
        displayQty: roundedQty >= 1 ? `${roundedQty.toFixed(1).replace('.0', '')} kg` : `${Math.round(roundedQty * 1000)} g`,
        subtotal: roundedQty * item.price
      });
    });

    // Processar Acompanhamentos
    acompItems.forEach(item => {
      const shareKg = (totalAcompKg / acompItems.length) * (item.weightFactor || 1);
      if (item.unit === 'pct') {
        const units = Math.max(1, Math.ceil(shareKg / item.weightPerUnit));
        calculatedList.push({
          ...item,
          group: 'acompanhamentos',
          quantity: units,
          displayQty: `${units} ${units === 1 ? 'pacote' : 'pacotes'}`,
          subtotal: units * item.price
        });
      } else {
        const roundedKg = Math.max(0.3, Math.ceil(shareKg * 10) / 10);
        calculatedList.push({
          ...item,
          group: 'acompanhamentos',
          quantity: roundedKg,
          displayQty: roundedKg >= 1 ? `${roundedKg.toFixed(1).replace('.0', '')} kg` : `${Math.round(roundedKg * 1000)} g`,
          subtotal: roundedKg * item.price
        });
      }
    });

    // Processar Cerveja (apenas se houver adultos)
    cervejaItems.forEach(item => {
      if (totalAdults > 0) {
        const shareLiters = totalCervejaLiters / cervejaItems.length;
        const cans = Math.max(2, Math.ceil(shareLiters / item.litersPerUnit));
        const litersTotal = (cans * item.litersPerUnit).toFixed(1);
        calculatedList.push({
          ...item,
          group: 'bebidas',
          quantity: cans,
          displayQty: `${cans} latas (~${litersTotal}L)`,
          subtotal: cans * item.price
        });
      }
    });

    // Processar Bebidas Não Alcoólicas
    if (naoAlcoolItems.length > 0) {
      const weights = { refrigerante: 0.55, agua: 0.25, suco: 0.2 };
      const totalWeight = naoAlcoolItems.reduce((acc, i) => acc + (weights[i.id] || 0.33), 0);

      naoAlcoolItems.forEach(item => {
        const itemWeight = (weights[item.id] || 0.33) / totalWeight;
        const shareLiters = totalNaoAlcoolLiters * itemWeight;
        const units = Math.max(1, Math.ceil(shareLiters / item.litersPerUnit));
        calculatedList.push({
          ...item,
          group: 'bebidas',
          quantity: units,
          displayQty: `${units} ${item.unit}`,
          subtotal: units * item.price
        });
      });
    }

    // Processar Suprimentos Extras
    const meatBaseForSupplies = accumulatedMeatKg > 0 ? accumulatedMeatKg : totalGuests * 0.45;
    const totalDrinkLitersEstimate =
      (totalAdults > 0 && cervejaItems.length > 0 ? totalCervejaLiters : 0) +
      (naoAlcoolItems.length > 0 ? totalNaoAlcoolLiters : 0);

    selectedItems
      .filter(i => i.category === 'suprimento')
      .forEach(item => {
        let units = 1;
        if (item.id === 'carvao') {
          units = Math.max(1, Math.ceil((meatBaseForSupplies * 1.2) / 5));
        } else if (item.id === 'sal_grosso') {
          units = Math.max(1, Math.ceil((meatBaseForSupplies * 0.035) / 1));
        } else if (item.id === 'gelo') {
          const byDrinks = totalDrinkLitersEstimate / 7;
          const byGuests = totalGuests / 6;
          units = Math.max(1, Math.ceil(Math.max(byDrinks, byGuests)));
        } else if (item.id === 'descartaveis') {
          units = Math.max(1, Math.ceil(totalGuests / 12));
        }

        calculatedList.push({
          ...item,
          group: 'suprimentos',
          quantity: units,
          displayQty: `${units} ${item.unit}`,
          subtotal: units * item.price
        });
      });

    const totalCost = calculatedList.reduce((sum, item) => sum + item.subtotal, 0);
    const costPerAdult = totalAdults > 0 ? totalCost / totalAdults : totalCost / totalGuests;

    const customRound = (value) => {
      const integerPart = Math.floor(value);
      const decimalPart = value - integerPart;

      // Se o decimal for até 0.5, mantém a parte inteira. Se for maior que 0.5, soma +1.
      if (decimalPart <= 0.5) {
        return integerPart;
      } else {
        return integerPart + 1;
      }
    };

    return {
      results: calculatedList,
      totalMeatKg: accumulatedMeatKg,
      totalCarnes: ((0.5 * totalAdults) + (0.15 * children)) * durationMultiplier,
      totalBebidas: customRound((1 * totalAdults) * durationMultiplier),
      totalCervejas: customRound((3 * totalAdults) * durationMultiplier),
      totalCost,
      costPerAdult,
      grouped: {
        carnes: calculatedList.filter(i => i.group === 'carnes'),
        vegetarianos: calculatedList.filter(i => i.group === 'vegetariano'),
        acompanhamentos: calculatedList.filter(i => i.group === 'acompanhamentos'),
        bebidas: calculatedList.filter(i => i.group === 'bebidas'),
        suprimentos: calculatedList.filter(i => i.group === 'suprimentos'),
      }
    };
  }, [men, women, children, durationMultiplier, items, totalGuests, totalAdults]);

  const formatCurrency = (val) =>
    val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleCopyWhatsApp = async () => {
    const lines = [
      `🔥 *LISTA DO CHURRASCO* 🔥`,
      `👥 *Convidados:* ${men} Homens, ${women} Mulheres, ${children} Crianças (${totalGuests} pessoas)`,
      `⏱️ *Duração estimada:* ${duration} horas`,
      `🥩 *Total de Carnes:* ${calculation?.totalMeatKg ? calculation.totalMeatKg.toFixed(1) : '0'} kg`,
      ``
    ];

    // Função auxiliar protegida contra listas nulas ou indefinidas
    const addSection = (title, emoji, list) => {
      if (Array.isArray(list) && list.length > 0) {
        lines.push(`${emoji} *${title.toUpperCase()}*`);
        list.forEach(item => {
          const priceStr = showPrices ? ` — ${formatCurrency(item.subtotal)}` : '';
          lines.push(`• ${item.name}: *${item.displayQty}*${priceStr}`);
        });
        lines.push(``);
      }
    };

    // Usa optional chaining (?.) para evitar quebras caso o objeto grouped venha vazio
    const grouped = calculation?.grouped || {};

    addSection('Carnes', '🥩', grouped.carnes);
    addSection('Legumes e Vegetais', '🥕', grouped.vegetariano || grouped.vegetarianos); // Aceita tanto singular quanto plural
    addSection('Acompanhamentos', '🥖', grouped.acompanhamentos);
    addSection('Bebidas', '🍻', grouped.bebidas);
    addSection('Suprimentos', '🔥', grouped.suprimentos);

    if (showPrices && calculation) {
      lines.push(`💰 *Custo Total Estimado:* ${formatCurrency(calculation.totalCost || 0)}`);
      if (totalAdults > 0) {
        lines.push(`🍻 *Rateio por Adulto (${totalAdults}):* ${formatCurrency(calculation.costPerAdult || 0)}`);
      }
    }

    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const catalogSections = [
    {
      key: 'bovina',
      title: 'Carnes Bovinas',
      subtitle: 'Cortes principais na grelha',
      icon: Beef,
      accent: 'text-red-500',
      badge: 'bg-red-500/10 text-red-400 border-red-500/20'
    },
    {
      key: 'suino',
      title: 'Suínos',
      subtitle: 'Cortes suínos e linguiças',
      icon: Flame,
      accent: 'text-rose-400',
      badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
    },
    {
      key: 'aves',
      title: 'Aves',
      subtitle: 'Asas, sobrecoxas e coração',
      icon: Drumstick,
      accent: 'text-amber-500',
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    },
    {
      key: 'vegetariano',
      title: 'Legumes',
      subtitle: 'Legumes e vegetais',
      icon: Carrot,
      accent: 'text-amber-500',
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    },
    {
      key: 'acompanhamento',
      title: 'Acompanhamentos',
      subtitle: 'Guarnições clássicas',
      icon: Utensils,
      accent: 'text-yellow-500',
      badge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
    },
    {
      key: 'bebidas',
      title: 'Bebidas',
      subtitle: 'Alcoólicas e refrescos',
      icon: Beer,
      accent: 'text-orange-500',
      badge: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      filterFn: (i) => i.category === 'bebida_alcool' || i.category === 'bebida_nao_alcool'
    },
    {
      key: 'suprimento',
      title: 'Suprimentos & Brasa',
      subtitle: 'Essenciais para não faltar nada',
      icon: Package,
      accent: 'text-stone-300',
      badge: 'bg-stone-500/10 text-stone-300 border-stone-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-[#14110f] text-[#f5efe6] font-sans selection:bg-orange-500 selection:text-white pb-16">
      <style>{`
        @media print {
          body { background: #ffffff !important; color: #000000 !important; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          .print-card {
            background: #ffffff !important;
            border: 1px solid #d6d3d1 !important;
            color: #1c1917 !important;
            box-shadow: none !important;
          }
          .print-text-dark { color: #1c1917 !important; }
        }
      `}</style>

      {/* Cabeçalho Temático Brasa & Carvão */}
      <header className="relative overflow-hidden border-b border-stone-800/80 bg-gradient-to-b from-[#231914] via-[#1a1411] to-[#14110f] no-print">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[600px] rounded-full bg-orange-600/20 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-red-600 to-amber-700 shadow-lg shadow-orange-950/60 ring-1 ring-orange-400/30">
                <Flame className="h-8 w-8 text-white fill-amber-200/30" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/15 px-2.5 py-0.5 text-xs font-semibold text-orange-400 border border-orange-500/25">
                    <ChefHat className="h-3.5 w-3.5" /> ChurrasCalc
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-50 mt-1">
                  Calculadora de Churrasco
                </h1>
                <p className="text-sm text-stone-400">
                  Planeje carnes, bebidas, suprimentos e o rateio exato sem desperdício.
                </p>
              </div>
            </div>

            {/* Ações rápidas e Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-stone-400 mr-1 hidden sm:inline">
                Atalhos:
              </span>
              <button
                onClick={() => applyPreset('casal')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700/80 transition cursor-pointer"
              >
                Casais (4p)
              </button>
              <button
                onClick={() => applyPreset('familia')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700/80 transition cursor-pointer"
              >
                Família (16p)
              </button>
              <button
                onClick={() => applyPreset('galera')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700/80 transition cursor-pointer"
              >
                Festão (24p)
              </button>
              <button
                onClick={handleReset}
                title="Restaurar valores padrão"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/40 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Resetar
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* COLUNA ESQUERDA: Configurador */}
          <div className="lg:col-span-7 space-y-6 no-print">

            {/* 1. Painel de Convidados e Duração */}
            <section className="rounded-2xl bg-[#1c1714] border border-stone-800/90 p-5 sm:p-6 shadow-xl">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-orange-500/15 text-orange-400">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-amber-50">1. Quem vai participar?</h2>
                    <p className="text-xs text-stone-400">Ajuste a quantidade de convidados e o tempo de festa</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-stone-400 block">Total</span>
                  <span className="text-xl font-extrabold text-orange-400">
                    {totalGuests} {totalGuests === 1 ? 'pessoa' : 'pessoas'}
                  </span>
                </div>
              </div>

              {/* Contadores de Pessoas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
                {[
                  { label: 'Homens', sub: 'Consumo alto', value: men, setter: setMen, color: 'text-orange-400' },
                  { label: 'Mulheres', sub: 'Consumo médio', value: women, setter: setWomen, color: 'text-amber-400' },
                  { label: 'Crianças', sub: 'Sem álcool', value: children, setter: setChildren, color: 'text-yellow-300' },
                ].map((person) => (
                  <div
                    key={person.label}
                    className="flex flex-col justify-between rounded-xl bg-[#251e1a] border border-stone-800 p-4 transition hover:border-stone-700"
                  >
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="font-bold text-amber-50 block">{person.label}</span>
                        <span className="text-[11px] text-stone-400">{person.sub}</span>
                      </div>
                      <span className={`text-2xl font-black ${person.color}`}>{person.value}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => person.setter(Math.max(0, person.value - 1))}
                        aria-label={`Diminuir ${person.label}`}
                        className="flex-1 h-10 flex items-center justify-center rounded-lg bg-stone-800 hover:bg-stone-700 active:scale-95 text-stone-200 transition cursor-pointer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => person.setter(person.value + 1)}
                        aria-label={`Aumentar ${person.label}`}
                        className="flex-1 h-10 flex items-center justify-center rounded-lg bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 active:scale-95 text-white font-bold shadow-sm transition cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Duração do Evento */}
              <div className="pt-4 border-t border-stone-800/80">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-4 w-4 text-orange-400" />
                  <span className="text-sm font-semibold text-amber-50">Duração do Churrasco</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {DURATIONS.map((d) => {
                    const active = duration === d.hours;
                    return (
                      <button
                        key={d.hours}
                        type="button"
                        onClick={() => setDuration(d.hours)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          active
                            ? 'bg-gradient-to-br from-orange-600/25 to-red-600/20 border-orange-500 text-amber-50 shadow-md shadow-orange-950/30'
                            : 'bg-[#251e1a] border-stone-800 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                        }`}
                      >
                        <div className="font-bold text-sm sm:text-base flex items-center justify-between">
                          <span>{d.label}</span>
                          {active && <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />}
                        </div>
                        <span className="text-[11px] opacity-80 block mt-0.5">{d.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* NOVO: Card Total de Carnes */}
              <div className="mt-5 pt-5 border-t border-stone-800/80">
                <div className="rounded-2xl bg-[#191512] border border-stone-800/90 px-5 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/20">
                      <Beef className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                        Total de Carnes
                      </h3>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Peso total sugerido
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-amber-500 tracking-tight block leading-none">
                      {calculation.totalCarnes.toFixed(2).replace('.', ',')} kg
                    </span>
                    <span className="text-[11px] sm:text-xs text-stone-300 block mt-1.5">
                      Faixa: {calculation.totalCarnes.toFixed(2).replace('.', ',')} kg a{' '}
                      {(calculation.totalCarnes * 1.2).toFixed(2).replace('.', ',')} kg
                    </span>
                  </div>
                </div>
              </div>
              {/* NOVO: Card Total de Bebidas */}
              <div className="mt-3 pt-3 border-t border-stone-800/80">
                <div className="rounded-2xl bg-[#191512] border border-stone-800/90 px-5 py-4 flex items-center justify-between gap-4">
                  {/* Lado Esquerdo: Ícone e Títulos */}
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/20">
                      <CupSoda className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                        Total de Bebidas - Sucos e Refrigerantes
                      </h3>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Líquidos totais estimados em Litros
                      </p>
                    </div>
                  </div>
                  {/* Lado Direito: Valor em Litros e Legenda */}
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-amber-500 tracking-tight block leading-none">
                      {calculation.totalBebidas ? calculation.totalBebidas.toFixed(1).replace('.', ',') : '0,0'} L
                    </span>
                  </div>
                </div>
              </div>
              {/* NOVO: Card Total de Cervejas */}
              <div className="mt-3 pt-3 border-t border-stone-800/80">
                <div className="rounded-2xl bg-[#191512] border border-stone-800/90 px-5 py-4 flex items-center justify-between gap-4">
                  {/* Lado Esquerdo: Ícone e Títulos */}
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/20">
                      <Beer className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                        Total de Cerveja
                      </h3>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Latas de 350ml cada
                      </p>
                    </div>
                  </div>
                  {/* Lado Direito: Valor em Litros e Legenda */}
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-amber-500 tracking-tight block leading-none">
                      {calculation.totalCervejas ? calculation.totalCervejas.toFixed(1).replace('.', ',') : '0,0'} Latas
                    </span>
                  </div>
                </div>
              </div>

            </section>

            {/* 2. Seleção Personalizável de Itens */}
            <section className="rounded-2xl bg-[#1c1714] border border-stone-800/90 p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-red-500/15 text-red-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-amber-50">2. Monte seu Cardápio</h2>
                    <p className="text-xs text-stone-400">
                      As cotas são divididas proporcionalmente entre os itens marcados
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPrices(!showPrices)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer self-start sm:self-auto ${
                    showPrices
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-stone-800 border-stone-700 text-stone-400'
                  }`}
                >
                  <DollarSign className="h-4 w-4" />
                  {showPrices ? 'Estimativa de Preços: ON' : 'Estimativa de Preços: OFF'}
                </button>
              </div>

              {/* Abas rápidas de filtro */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-5 flex-wrap">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'bovina', label: 'Bovinas' },
                  { id: 'suino', label: 'Suínos' },
                  { id: 'aves', label: 'Aves' },
                  { id: 'vegetariano', label: 'Legumes/Vegetais' },
                  { id: 'acompanhamento', label: 'Acompanhamentos' },
                  { id: 'bebidas', label: 'Bebidas' },
                  { id: 'suprimento', label: 'Suprimentos' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-orange-600 text-white shadow'
                        : 'bg-[#251e1a] text-stone-400 hover:text-stone-200 border border-stone-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Lista de Categorias */}
              <div className="space-y-6">
                {catalogSections
                  .filter(sec => activeTab === 'all' || activeTab === sec.key)
                  .map(section => {
                    const Icon = section.icon;
                    const sectionItems = items.filter(i =>
                      section.filterFn ? section.filterFn(i) : i.category === section.key
                    );

                    return (
                      <div key={section.key}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${section.accent}`} />
                            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-200">
                              {section.title}
                            </h3>
                          </div>
                          <span className="text-xs text-stone-500">
                            {sectionItems.filter(i => i.selected).length}/{sectionItems.length} selecionados
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {sectionItems.map(item => (
                            <div
                              key={item.id}
                              onClick={() => toggleItem(item.id)}
                              className={`group relative flex flex-col justify-between p-3.5 rounded-xl border transition cursor-pointer select-none ${
                                item.selected
                                  ? 'bg-[#29201b] border-orange-500/60 shadow-sm'
                                  : 'bg-[#1f1a17]/60 border-stone-800/80 opacity-70 hover:opacity-100 hover:border-stone-700'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-2.5">
                                  <div
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                                      item.selected
                                        ? 'bg-orange-600 border-orange-500 text-white'
                                        : 'border-stone-600 bg-stone-900'
                                    }`}
                                  >
                                    {item.selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                  </div>
                                  <div>
                                    <span className="font-semibold text-sm text-amber-50 block leading-snug">
                                      {item.name}
                                    </span>
                                    <span className="text-[11px] text-stone-400 block mt-0.5">
                                      {item.tip}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {showPrices && (
                                <div
                                  onClick={(e) => e.stopPropagation()}
                                  className="mt-3 pt-2.5 border-t border-stone-800/80 flex items-center justify-between text-xs"
                                >
                                  <span className="text-stone-400">Preço/{item.unit}:</span>
                                  <div className="flex items-center gap-1 bg-stone-900/90 border border-stone-700/80 rounded-lg px-2 py-1 focus-within:border-orange-500">
                                    <span className="text-stone-500">R$</span>
                                    <input
                                      type="number"
                                      step="0.50"
                                      min="0"
                                      value={item.price}
                                      onChange={(e) => updateItemPrice(item.id, e.target.value)}
                                      className="w-16 bg-transparent text-right font-semibold text-amber-100 focus:outline-none"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </section>
          </div>

          {/* COLUNA DIREITA: Resumo e Lista de Compras */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-5">
            <div className="rounded-2xl bg-[#1c1714] border border-stone-800 p-5 sm:p-6 shadow-2xl print-card">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 no-print">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-amber-50 print-text-dark">
                      Lista de Compras
                    </h2>
                    <p className="text-xs text-stone-400">
                      {totalGuests} convidados • {duration}h de festa
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 block">
                    Total de Carnes
                  </span>
                  <span className="text-xl font-black text-orange-400 print-text-dark">
                    {calculation.totalMeatKg.toFixed(1)} kg
                  </span>
                </div>
              </div>

              {/* Cards de Custo e Rateio */}
              {showPrices && totalGuests > 0 && (
                <div className="grid grid-cols-2 gap-3 my-4 p-3.5 rounded-xl bg-gradient-to-br from-[#28201b] to-[#201915] border border-orange-500/20">
                  <div>
                    <span className="text-[11px] text-stone-400 block">Custo Total Estimado</span>
                    <span className="text-lg sm:text-xl font-extrabold text-emerald-400 print-text-dark">
                      {formatCurrency(calculation.totalCost)}
                    </span>
                  </div>
                  <div className="border-l border-stone-800 pl-3">
                    <span className="text-[11px] text-stone-400 block">
                      Rateio ({totalAdults > 0 ? `${totalAdults} adultos` : `${totalGuests} pessoas`})
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold text-amber-300 print-text-dark">
                      {formatCurrency(calculation.costPerAdult)}
                    </span>
                  </div>
                </div>
              )}

              {/* Lista de Itens Calculados */}
              {totalGuests === 0 || calculation.results.length === 0 ? (
                <div className="py-12 text-center text-stone-400">
                  <Flame className="h-10 w-10 mx-auto mb-2 text-stone-600" />
                  <p className="text-sm font-medium">
                    Adicione convidados e selecione itens no cardápio para calcular.
                  </p>
                </div>
              ) : (
                <div className="space-y-5 mt-4 max-h-[520px] overflow-y-auto pr-1">
                  {[
                    { title: 'Carnes', list: calculation.grouped.carnes, color: 'text-red-400' },
                    { title: 'Legumes/Vegetais', list: calculation.grouped.vegetarianos, color: 'text-red-400' },
                    { title: 'Acompanhamentos', list: calculation.grouped.acompanhamentos, color: 'text-yellow-400' },
                    { title: 'Bebidas', list: calculation.grouped.bebidas, color: 'text-orange-400' },
                    { title: 'Suprimentos', list: calculation.grouped.suprimentos, color: 'text-stone-300' },
                  ]
                    .filter(g => g.list.length > 0)
                    .map(group => (
                      <div key={group.title}>
                        <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 ${group.color} print-text-dark`}>
                          {group.title}
                        </h3>
                        <ul className="space-y-2">
                          {group.list.map(item => (
                            <li
                              key={item.id}
                              className="flex items-center justify-between text-sm py-1.5 px-2.5 rounded-lg bg-[#251e1a]/70 border border-stone-800/60"
                            >
                              <span className="text-stone-200 font-medium print-text-dark">
                                {item.name}
                              </span>
                              <div className="text-right shrink-0 ml-2">
                                <span className="font-bold text-amber-100 block print-text-dark">
                                  {item.displayQty}
                                </span>
                                {showPrices && (
                                  <span className="text-[11px] text-stone-400">
                                    {formatCurrency(item.subtotal)}
                                  </span>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              )}

              {/* Botões de Ação */}
              {calculation.results.length > 0 && (
                <div className="mt-6 pt-4 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5 no-print">
                  <button
                    type="button"
                    onClick={handleCopyWhatsApp}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/40 transition cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Copiado p/ WhatsApp!' : 'Copiar p/ WhatsApp'}
                  </button>
                  {/*
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 transition cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    Imprimir Lista
                  </button>
                  */}
                </div>
                
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}