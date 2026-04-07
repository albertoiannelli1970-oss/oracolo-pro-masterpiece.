/**
 * DoctorLogic.js - Il Cervello Diagnostico
 * Analizza i dati aziendali per diagnosticare la "salute" dell'impresa.
 */

const DoctorLogic = {
  
  // Parametri di riferimento del settore (Benchmark)
  BENCHMARKS: {
    primeCostMax: 60,       // Food + Labor non deve superare il 60%
    laborCostMax: 35,      // Costo del personale ideale < 35%
    foodCostMax: 30,       // Costo materie prime ideale < 30%
    utilityCostMax: 5      // Utenze ideali < 5%
  },

  /**
   * Calcola i parametri vitali del business
   */
  calculateVitals: (incassi, spese) => {
    const totalExpenses = Object.values(spese).reduce((a, b) => a + b, 0);
    const profit = incassi - totalExpenses;
    const profitMargin = (profit / incassi) * 100;
    
    const laborCostPct = (spese.personale / incassi) * 100;
    const foodCostPct = (spese.materiePrime / incassi) * 100;
    const primeCostPct = laborCostPct + foodCostPct;
    const utilityCostPct = (spese.utenze / incassi) * 100;

    return {
      revenue: incassi,
      profit: profit,
      profitMargin: profitMargin.toFixed(1),
      laborCost: laborCostPct.toFixed(1),
      foodCost: foodCostPct.toFixed(1),
      primeCost: primeCostPct.toFixed(1),
      utilityCost: utilityCostPct.toFixed(1),
      isHealthy: primeCostPct <= DoctorLogic.BENCHMARKS.primeCostMax
    };
  },

  /**
   * Diagnosi automatica basata sui parametri vitali
   */
  diagnose: (vitals) => {
    const findings = [];
    
    if (vitals.primeCost > DoctorLogic.BENCHMARKS.primeCostMax) {
      findings.push({
        severity: "CRITICA",
        area: "Prime Cost",
        observation: `Il Prime Cost (${vitals.primeCost}%) è fuori controllo. Il "paziente" sta perdendo ossigeno finanziario.`
      });
    }

    if (vitals.laborCost > DoctorLogic.BENCHMARKS.laborCostMax) {
      findings.push({
        severity: "AVVISO",
        area: "Personale",
        observation: `Incidenza personale elevata (${vitals.laborCost}%). Possibile sovraffollamento nei turni di scarico.`
      });
    }

    if (vitals.utilityCost > DoctorLogic.BENCHMARKS.utilityCostMax) {
      findings.push({
        severity: "AVVISO",
        area: "Utenze",
        observation: `Costi energetici sopra la media (${vitals.utilityCost}%). Verificare sprechi o tariffe obsolete.`
      });
    }

    return findings;
  },

  /**
   * La Cura (Le Prescrizioni)
   */
  getPrescription: (findings) => {
    if (findings.length === 0) {
      return ["Stato di salute eccellente. Continua il monitoraggio preventivo."];
    }

    const cures = [];
    findings.forEach(f => {
      if (f.area === "Prime Cost") {
        cures.push("Rivedere immediatamente i prezzi del menu o rinegoziare i prezzi d'acquisto.");
      }
      if (f.area === "Personale") {
        cures.push("Ottimizzare la turnistica: tagliare 1 persona nelle ore di bassa affluenza (15:00-18:00).");
      }
      if (f.area === "Utenze") {
        cures.push("Richiedere un check-up energetico gratuito e passare a tariffe a consumo variabile.");
      }
    });

    return cures;
  }
};

export default DoctorLogic;
