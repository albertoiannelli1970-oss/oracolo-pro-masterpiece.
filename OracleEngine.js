/**
 * OracleEngine.js - Il "Cervello" de L'Oracolo
 * Gestisce la logica predittiva per il personale e le scorte.
 */

const OracleEngine = {
  // Simulazione di un database storico di base
  historicalAverages: {
    pranzo: { cucina: 3, sala: 2, picco: "13:00" },
    cena: { cucina: 5, sala: 4, picco: "21:00" },
    weekend_cena: { cucina: 7, sala: 6, picco: "21:30" }
  },

  /**
   * Prevede il personale necessario based on orario e affluenza stimata
   */
  predictStaffing: (hour, estimatedGuests) => {
    let baseCucina = 2;
    let baseSala = 1;

    // Fattore di carico (1 dipendente ogni 10 ospiti stimati)
    const loadFactor = Math.ceil(estimatedGuests / 15);
    
    // Picchi orari
    if (hour >= 12 && hour <= 14) {
      baseCucina += 2;
      baseSala += 2;
    } else if (hour >= 19 && hour <= 23) {
      baseCucina += 4;
      baseSala += 4;
    }

    return {
      cucina: baseCucina + loadFactor,
      sala: baseSala + loadFactor,
      rushProbability: (hour >= 20 && hour <= 22) ? "Alta" : "Bassa"
    };
  },

  /**
   * Identifica scorte a rischio
   */
  checkStockOracle: (inventory) => {
    const alerts = [];
    inventory.forEach(item => {
      // Se lo stock attuale copre meno di 1.5 volte il consumo previsto
      if (item.current < item.predictedDemand * 1.5) {
        alerts.push({
          name: item.name,
          urgency: item.current < item.predictedDemand ? "Critica" : "Moderata",
          message: `Rischio esaurimento entro ${item.daysLeft} ore.`
        });
      }
    });
    return alerts;
  },

  /**
   * La Voce dell'Oracolo: Genera consigli strategici
   */
  getDailyAdvice: (dayType, weather, events) => {
    const advice = [];
    
    if (dayType === "weekend") {
      advice.push("Weekend in arrivo: Aumentare prep-time cucina del 20%.");
    }
    
    if (weather === "pioggia") {
      advice.push("Prevista pioggia: Calo affluenza tavoli esterni (-15%). Puntare sul Delivery.");
    }
    
    if (events.length > 0) {
      advice.push(`Evento Locale (${events[0]}): Atteso picco di brinderie. Rafforzare il Bar.`);
    }

    return advice.length > 0 ? advice : ["Giornata stabile. Mantieni i livelli standard."];
  }
};

export default OracleEngine;
