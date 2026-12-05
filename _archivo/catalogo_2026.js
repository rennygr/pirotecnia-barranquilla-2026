/**
 * CATÁLOGO DE PÓLVORA 2026 - Pirotecnia Barranquilla
 * Versión: 15.0
 * Fecha: 2026-12-04
 *
 * Cambios v14.0 (desde v13.0):
 *   - Precios actualizados según Hoja 1 y correcciones del dueño:
 *     · Torta 25: $80,000 → $65,000
 *     · Rosita paq x6: $12,000 → $10,000
 *     · Vara Soplona uni: $14,000 → $13,000
 *     · Cuco Pequeña uni: $6,000 → $5,000
 *   - Bazuka Mini: presentación corregida de "Pack" a "Unidad"
 *   - Mariposa: presentación corregida de "Pack" a "Unidad"
 *   - Nuevas entradas unitarias: Cuco Grande uni $10,000,
 *     4 Golpes uni $2,500, Metralleta uni (pendiente),
 *     Helicóptero uni (pendiente)
 *   - Variable CATALOGO_2026 = solo activos (index.html sin cambios)
 *   - Combos nuevos desactivados hasta confirmar márgenes
 *   - Eliminado costo_base del archivo público (seguridad)
 *   - precio_venta: 0 = pendiente de liquidar por el dueño
 */

const _CATALOGO_COMPLETO = [

  // =============================================
  // VOLCANES & FUENTES
  // =============================================
  { codigo: "POL-001", categoria: "Volcanes & Fuentes", nombre: "Volcancito", presentacion: "Pack x10", precio_venta: 15000, activo: true },
  { codigo: "POL-002", categoria: "Volcanes & Fuentes", nombre: "Volcancito", presentacion: "Unidad", precio_venta: 2000, activo: true },
  { codigo: "POL-003", categoria: "Volcanes & Fuentes", nombre: "Volcancito", presentacion: "Docena x12", precio_venta: 0, activo: false },
  { codigo: "POL-004", categoria: "Volcanes & Fuentes", nombre: "Volcán Grande", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-005", categoria: "Volcanes & Fuentes", nombre: "Volcán Grande", presentacion: "Pack x5", precio_venta: 0, activo: false },
  { codigo: "POL-006", categoria: "Volcanes & Fuentes", nombre: "Volcán Grande", presentacion: "Docena x12", precio_venta: 0, activo: false },
  { codigo: "POL-007", categoria: "Volcanes & Fuentes", nombre: "Fuente Cuco Pequeña", presentacion: "Pack", precio_venta: 55000, activo: true },
  { codigo: "POL-007B", categoria: "Volcanes & Fuentes", nombre: "Fuente Cuco Pequeña", presentacion: "Unidad", precio_venta: 5000, activo: true },
  { codigo: "POL-008", categoria: "Volcanes & Fuentes", nombre: "Fuente Cuco Grande", presentacion: "Pack", precio_venta: 55000, activo: true },
  { codigo: "POL-008B", categoria: "Volcanes & Fuentes", nombre: "Fuente Cuco Grande", presentacion: "Unidad", precio_venta: 10000, activo: true },
  { codigo: "POL-009", categoria: "Volcanes & Fuentes", nombre: "Fuente Festival / Triangular", presentacion: "Unidad", precio_venta: 0, activo: false },

  // =============================================
  // LUCES / BENGALAS / HUMOS
  // =============================================
  { codigo: "POL-010", categoria: "Luces/Bengalas/Humos", nombre: "Chispitas Mariposas", presentacion: "Pack x12", precio_venta: 19000, activo: true },
  { codigo: "POL-011", categoria: "Luces/Bengalas/Humos", nombre: "Chispitas Mariposas", presentacion: "Unidad", precio_venta: 2000, activo: true },
  { codigo: "POL-012", categoria: "Luces/Bengalas/Humos", nombre: "Bengala de Humo", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-013", categoria: "Luces/Bengalas/Humos", nombre: "Humo de Colores", presentacion: "Pack x3", precio_venta: 0, activo: false },

  // =============================================
  // EFECTOS GIRATORIOS & PISO
  // =============================================
  { codigo: "POL-014", categoria: "Efectos Giratorios & Piso", nombre: "Rosa Cracker (Rosita)", presentacion: "Caja x72", precio_venta: 60000, activo: true },
  { codigo: "POL-015", categoria: "Efectos Giratorios & Piso", nombre: "Rosa Cracker (Rosita)", presentacion: "Paquete x6", precio_venta: 10000, activo: true },
  { codigo: "POL-016", categoria: "Efectos Giratorios & Piso", nombre: "Rosa Cracker (Rosita)", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-017", categoria: "Efectos Giratorios & Piso", nombre: "Crackel Barrel (Barrilito)", presentacion: "Caja x5", precio_venta: 40000, activo: true },
  { codigo: "POL-018", categoria: "Efectos Giratorios & Piso", nombre: "Crackel Barrel (Barrilito)", presentacion: "Unidad", precio_venta: 10000, activo: true },
  { codigo: "POL-019", categoria: "Efectos Giratorios & Piso", nombre: "Helicóptero", presentacion: "Pack x6", precio_venta: 30000, activo: true },
  { codigo: "POL-019B", categoria: "Efectos Giratorios & Piso", nombre: "Helicóptero", presentacion: "Unidad", precio_venta: 0, activo: true },
  { codigo: "POL-053", categoria: "Efectos Giratorios & Piso", nombre: "Mariposa", presentacion: "Unidad", precio_venta: 40000, activo: true },

  // =============================================
  // VARAS / COHETES / LANZADORES
  // =============================================
  { codigo: "POL-020", categoria: "Varas/Cohetes/Lanzadores", nombre: "Vara Soplona", presentacion: "Docena x12", precio_venta: 130000, activo: true },
  { codigo: "POL-021", categoria: "Varas/Cohetes/Lanzadores", nombre: "Vara Soplona", presentacion: "Unidad", precio_venta: 13000, activo: true },
  { codigo: "POL-022", categoria: "Varas/Cohetes/Lanzadores", nombre: "Vara Soplona", presentacion: "Pack x6", precio_venta: 0, activo: false },
  { codigo: "POL-023", categoria: "Varas/Cohetes/Lanzadores", nombre: "Mini Cohete Silbador", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-024", categoria: "Varas/Cohetes/Lanzadores", nombre: "Voladores Virgen del Carmen", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-025", categoria: "Varas/Cohetes/Lanzadores", nombre: "Bazuka Mini", presentacion: "Unidad", precio_venta: 90000, activo: true },
  { codigo: "POL-026", categoria: "Varas/Cohetes/Lanzadores", nombre: "Bazuka 188 Luces", presentacion: "Unidad", precio_venta: 0, activo: false },

  // =============================================
  // DETONANTES MENORES
  // =============================================
  { codigo: "POL-027", categoria: "Detonantes Menores", nombre: "Traqui Traqui", presentacion: "Pack x3 hojas", precio_venta: 27000, activo: true },
  { codigo: "POL-028", categoria: "Detonantes Menores", nombre: "Traqui Traqui", presentacion: "Hoja", precio_venta: 9000, activo: true },
  { codigo: "POL-029", categoria: "Detonantes Menores", nombre: "Zeus Pintalabios", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-030", categoria: "Detonantes Menores", nombre: "Zeus Pintalabios", presentacion: "Pack x6", precio_venta: 0, activo: false },
  { codigo: "POL-031", categoria: "Detonantes Menores", nombre: "Zeus Pintalabios", presentacion: "Docena x12", precio_venta: 0, activo: false },

  // =============================================
  // GOLPES & ESTALLIDOS
  // =============================================
  { codigo: "POL-032", categoria: "Golpes & Estallidos", nombre: "4 Golpes", presentacion: "Caja x20", precio_venta: 50000, activo: true },
  { codigo: "POL-033", categoria: "Golpes & Estallidos", nombre: "4 Golpes", presentacion: "Cajita (Unidad)", precio_venta: 2500, activo: true },
  { codigo: "POL-034", categoria: "Golpes & Estallidos", nombre: "1 Golpe (Fosforito)", presentacion: "Caja x100", precio_venta: 45000, activo: true },
  { codigo: "POL-035", categoria: "Golpes & Estallidos", nombre: "1 Golpe (Fosforito)", presentacion: "Pack x50", precio_venta: 30000, activo: true },
  { codigo: "POL-036", categoria: "Golpes & Estallidos", nombre: "Martillo", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-037", categoria: "Golpes & Estallidos", nombre: "Martillo", presentacion: "Pack x6", precio_venta: 0, activo: false },
  { codigo: "POL-038", categoria: "Golpes & Estallidos", nombre: "Metralleta", presentacion: "Caja", precio_venta: 50000, activo: true },
  { codigo: "POL-038B", categoria: "Golpes & Estallidos", nombre: "Metralleta", presentacion: "Unidad", precio_venta: 0, activo: true },
  { codigo: "POL-040", categoria: "Golpes & Estallidos", nombre: "Triangulito / Tumbarancho", presentacion: "Pack x6", precio_venta: 0, activo: false },
  { codigo: "POL-041", categoria: "Golpes & Estallidos", nombre: "Detonante Especial A", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-042", categoria: "Golpes & Estallidos", nombre: "Detonante Especial B", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-043", categoria: "Golpes & Estallidos", nombre: "Detonante Especial C", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-044", categoria: "Golpes & Estallidos", nombre: "Detonante Especial D", presentacion: "Unidad", precio_venta: 0, activo: false },

  // =============================================
  // TORTAS & ESPECTÁCULOS AÉREOS
  // =============================================
  { codigo: "POL-045", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 16 Luces", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-046", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 19 Luces", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-047", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 25 Luces", presentacion: "Unidad", precio_venta: 65000, activo: true },
  { codigo: "POL-048", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 30 Luces", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-049", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 42 Luces", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-050", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 100 Luces", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-051", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta Revelación de Género", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-052", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta Show Especial / Gran Formato", presentacion: "Unidad", precio_venta: 0, activo: false },
  { codigo: "POL-054", categoria: "Tortas & Espectáculos Aéreos", nombre: "Torta 36 Luces", presentacion: "Unidad", precio_venta: 80000, activo: true },

  // =============================================
  // COMBOS (antiguos — desactivados)
  // =============================================
  { codigo: "COMBO-01", categoria: "Combos", nombre: "Combo Chispitas", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-02", categoria: "Combos", nombre: "Combo Familiar", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-03", categoria: "Combos", nombre: "Combo Noche Mágica", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-04", categoria: "Combos", nombre: "Combo Fiesta Total", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-05", categoria: "Combos", nombre: "Combo Premium", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-06", categoria: "Combos", nombre: "Combo Revelación", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-07", categoria: "Combos", nombre: "Combo Espectáculo", presentacion: "Combo", precio_venta: 0, activo: false },
  { codigo: "COMBO-08", categoria: "Combos", nombre: "Combo Mega Show", presentacion: "Combo", precio_venta: 0, activo: false },

  // =============================================
  // COMBOS NUEVOS 2026 (pendientes de aprobación)
  // =============================================
  {
    codigo: "COMBO-N01",
    categoria: "Combos",
    nombre: "Combo Chispa Barranquillera",
    presentacion: "Combo",
    precio_venta: 56000,
    activo: true,
    valor_individual: 61000,
    ahorro: 5000,
    ahorro_texto: "Ahorras $5,000 (8%)",
    contenido: [
      "Volcancito Pack x10",
      "Chispitas Mariposas Pack x12",
      "Traqui Traqui Pack x3 hojas"
    ]
  },
  {
    codigo: "COMBO-N02",
    categoria: "Combos",
    nombre: "Combo Familiar",
    presentacion: "Combo",
    precio_venta: 110000,
    activo: true,
    valor_individual: 121000,
    ahorro: 11000,
    ahorro_texto: "Ahorras $11,000 (9%)",
    contenido: [
      "Volcancito Pack x10",
      "Chispitas Mariposas Pack x12",
      "Rosa Cracker Caja x72",
      "Traqui Traqui Pack x3 hojas"
    ]
  },
  {
    codigo: "COMBO-N03",
    categoria: "Combos",
    nombre: "Combo Fiesta",
    presentacion: "Combo",
    precio_venta: 200000,
    activo: true,
    valor_individual: 221000,
    ahorro: 21000,
    ahorro_texto: "Ahorras $21,000 (10%)",
    contenido: [
      "Chispitas Mariposas Pack x12",
      "Rosa Cracker Caja x72",
      "Metralleta Caja",
      "Torta 25 Luces",
      "Traqui Traqui Pack x3 hojas"
    ]
  },
  {
    codigo: "COMBO-N04",
    categoria: "Combos",
    nombre: "Combo Premium Barranquilla",
    presentacion: "Combo",
    precio_venta: 470000,
    activo: true,
    valor_individual: 520000,
    ahorro: 50000,
    ahorro_texto: "Ahorras $50,000 (10%)",
    contenido: [
      "Fuente Cuco Grande Pack",
      "Fuente Cuco Pequeña Pack",
      "Rosa Cracker Caja x72",
      "Metralleta Caja",
      "Torta 36 Luces",
      "Bazuka Mini",
      "Vara Soplona Docena x12"
    ]
  }
];

/**
 * CATALOGO_2026: solo productos activos.
 * index.html lee esta variable — NO necesita cambios.
 */
const CATALOGO_2026 = _CATALOGO_COMPLETO.filter(p => p.activo);

/** Helpers */
function getProductosPorCategoria(categoria) {
  return CATALOGO_2026.filter(p => p.categoria === categoria);
}
function getCombosActivos() {
  return CATALOGO_2026.filter(p => p.categoria === "Combos");
}
