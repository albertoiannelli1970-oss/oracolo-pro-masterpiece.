/**
 * ModuleManager.js - Gestore Entità e Moduli Dinamici
 * Definisce la struttura di Banche, Personale e Assegni.
 */

const ModuleManager = {
  
  // Definizioni dei campi per ogni categoria
  SCHEMAS: {
    banca: {
      title: "Anagrafica Banca",
      fields: [
        { id: "nome", label: "Nome Banca", type: "text", placeholder: "es. Intesa Sanpaolo" },
        { id: "indirizzo", label: "Indirizzo", type: "text" },
        { id: "telefono", label: "Telefono", type: "tel" },
        { id: "iban", label: "IBAN", type: "text", placeholder: "IT 00 X 000..." },
        { id: "dipendente", label: "Nome Dipendente Referente", type: "text" },
        { id: "mansione", label: "Mansione Dipendente", type: "text" }
      ]
    },
    assegno: {
      title: "Emissione Assegno",
      fields: [
        { id: "bancaId", label: "Banca di Riferimento", type: "select" },
        { id: "nBlocchetto", label: "N. Blocchetto", type: "text" },
        { id: "importo", label: "Importo (€)", type: "number" },
        { id: "beneficiario", label: "A chi è stato fatto (Beneficiario)", type: "text" },
        { id: "data", label: "Data Emissione", type: "date" }
      ]
    }
  },

  /**
   * Salva un'entità (es. una Banca)
   */
  saveEntity: (category, data) => {
    const existing = JSON.parse(localStorage.getItem(`oracle_${category}`) || "[]");
    const newEntry = { ...data, id: Date.now() };
    existing.push(newEntry);
    localStorage.setItem(`oracle_${category}`, JSON.stringify(existing));
    return newEntry;
  },

  /**
   * Recupera tutte le entità di una categoria
   */
  getEntities: (category) => {
    return JSON.parse(localStorage.getItem(`oracle_${category}`) || "[]");
  }
};

export default ModuleManager;
