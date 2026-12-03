/* ==========================================================================
   AUTO IMPORT KZ — Customs Duty Calculation Engine (EAEU Decision No. 107)
   ========================================================================== */

(function () {
  function calculateCustoms(params) {
    var C = window.CUSTOMS_DATA.constants;
    var T = window.CUSTOMS_DATA.tariffTables;

    var price = Number(params.price);
    var currency = params.currency || "EUR";
    var rate = Number(params.rate);
    var engine = params.engine || "petrol";
    var cc = Number(params.cc) || 0;
    var hybridIceCc = Number(params.hybridIceCc) || 0;
    var age = Number(params.age);

    var effectiveCc = engine === "electric" ? 0 : engine === "hybrid" ? (hybridIceCc > 0 ? hybridIceCc : cc) : cc;
    var priceKzt = price * rate;
    var effectiveEurRate = currency === "EUR" ? rate : C.DEFAULT_EUR_RATE;
    var priceEur = priceKzt / effectiveEurRate;

    var ageCategory = age <= 3 ? "new" : age <= 5 ? "mid" : "old";

    var dutyKzt = 0;
    var dutyRule = { type: "ev" };

    if (engine === "electric") {
      dutyKzt = 0;
      dutyRule = { type: "ev" };
    } else if (age <= 3) {
      var newBracket = T.newCars[T.newCars.length - 1];
      for (var i = 0; i < T.newCars.length; i++) {
        if (priceEur <= T.newCars[i].maxEur) {
          newBracket = T.newCars[i];
          break;
        }
      }
      var byPctEur = priceEur * (newBracket.pct / 100);
      var byMinEur = effectiveCc * newBracket.minEurPerCc;
      dutyKzt = Math.round(Math.max(byPctEur, byMinEur) * effectiveEurRate);
      dutyRule = {
        type: "new",
        pct: newBracket.pct,
        min: newBracket.minEurPerCc
      };
    } else if (age <= 5) {
      var midBracket = T.used3to5[T.used3to5.length - 1];
      for (var j = 0; j < T.used3to5.length; j++) {
        if (effectiveCc <= T.used3to5[j].maxCc) {
          midBracket = T.used3to5[j];
          break;
        }
      }
      dutyKzt = Math.round(effectiveCc * midBracket.rate * effectiveEurRate);
      dutyRule = { type: "used", rate: midBracket.rate };
    } else {
      var oldBracket = T.usedOver5[T.usedOver5.length - 1];
      for (var m = 0; m < T.usedOver5.length; m++) {
        if (effectiveCc <= T.usedOver5[m].maxCc) {
          oldBracket = T.usedOver5[m];
          break;
        }
      }
      dutyKzt = Math.round(effectiveCc * oldBracket.rate * effectiveEurRate);
      dutyRule = { type: "used", rate: oldBracket.rate };
    }

    var utilCoeff = 0.14;
    if (engine === "electric") {
      utilCoeff = 0.14;
    } else if (age <= 3) {
      if (effectiveCc <= 2000) utilCoeff = 0.14;
      else if (effectiveCc <= 3000) utilCoeff = 0.20;
      else utilCoeff = 0.30;
    } else {
      if (effectiveCc <= 2000) utilCoeff = 0.25;
      else if (effectiveCc <= 3000) utilCoeff = 0.35;
      else utilCoeff = 0.50;
    }

    var clearanceKzt = Math.round(C.CLEARANCE_MRP * C.MRP);
    var utilKzt = Math.round(C.UTIL_BASE_MRP * C.MRP * utilCoeff);
    var primaryRegKzt = Math.round(C.PRIMARY_REG_MRP * C.MRP);
    var totalKzt = dutyKzt + clearanceKzt + utilKzt + primaryRegKzt;

    var totalEur = Math.round(totalKzt / effectiveEurRate);
    var totalUsd = Math.round(totalKzt / (effectiveEurRate * C.EUR_TO_USD_FACTOR));
    var dutySharePct = priceKzt > 0 ? (dutyKzt / priceKzt) * 100 : 0;

    return {
      priceKzt: Math.round(priceKzt),
      priceEur: Math.round(priceEur),
      effectiveEurRate: effectiveEurRate,
      effectiveCc: effectiveCc,
      ageCategory: ageCategory,
      dutyKzt: dutyKzt,
      dutyRule: dutyRule,
      clearanceKzt: clearanceKzt,
      utilCoeff: utilCoeff,
      utilKzt: utilKzt,
      primaryRegKzt: primaryRegKzt,
      totalKzt: totalKzt,
      totalEur: totalEur,
      totalUsd: totalUsd,
      dutySharePct: dutySharePct
    };
  }

  window.CustomsCalc = {
    calculate: calculateCustoms
  };
})();
