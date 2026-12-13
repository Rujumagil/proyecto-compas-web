import candidate from './launch-2027-catalog-candidate.json' with { type: 'json' };

// Read-only build-time projection; Evolution/Supabase must authorize real contracts.
const tierNames = {
  basic: { crm: 'básico', kpis: 'básicos' },
  customized: { crm: 'personalizado', kpis: 'personalizados' },
  advanced: { crm: 'avanzado', kpis: 'avanzados' },
};
const scopeLabels = {
  'standard website': 'Diseño de página web estándar',
  'Facebook business page setup': 'Configuración comercial de Facebook',
  'Instagram business profile setup': 'Configuración comercial de Instagram',
  'initial CRM customization': 'Personalización inicial de CRM',
  'business dashboard': 'Dashboard empresarial',
  'initial KPI configuration': 'Configuración inicial de KPIs',
};
if (candidate.status !== 'candidate' || candidate.commercialActivation !== 'disabled') {
  throw new Error('La web solo puede presentar este catálogo de lanzamiento con contratación deshabilitada.');
}
const localized = (dictionary, key) => {
  if (!Object.prototype.hasOwnProperty.call(dictionary, key)) throw new Error(`Campo de catálogo sin traducción: ${key}`);
  return dictionary[key];
};
export const commercialPlans = Object.freeze(candidate.plans.map((plan) => Object.freeze({
  ...plan,
  id: plan.billingCode,
  crm: localized(tierNames, plan.crm).crm,
  kpis: localized(tierNames, plan.kpis).kpis,
  andy: candidate.andyIncluded,
  includesVat: candidate.taxBehavior === 'inclusive',
  annualImplementation: candidate.implementation.eligiblePlans.includes(plan.code),
})));
export const implementation = Object.freeze({
  ...candidate.implementation,
  includes: Object.freeze(candidate.implementation.scope.map((item) => localized(scopeLabels, item))),
});
export const launchDate = candidate.launchDate;
export const conversationTerms = Object.freeze(candidate.conversation);
const benefit = candidate.studentBenefit;
const growth = commercialPlans.find((plan) => plan.id === benefit.planBillingCode);
const regularMonths = benefit.commitmentMonths - benefit.months;
const annualTotalMxn = benefit.months * benefit.monthlyMxn + regularMonths * growth.monthlyMxn;
if (annualTotalMxn !== benefit.annualTotalMxn || benefit.regularMonthlyMxn !== growth.monthlyMxn ||
    benefit.annualSavingsMxn !== growth.monthlyMxn * benefit.commitmentMonths - annualTotalMxn) {
  throw new Error('El beneficio estudiantil no concuerda con el catálogo.');
}
export const studentBenefit = Object.freeze({ ...benefit, regularMonths });
export const education = Object.freeze({ durationDays: candidate.education.durationDays, plans: Object.freeze(candidate.education.plans.map(plan => Object.freeze({...plan}))) });
export const mxn = (amount) => `$${new Intl.NumberFormat('es-MX').format(amount)} MXN`;
export const count = (amount) => new Intl.NumberFormat('es-MX').format(amount);
export const academyEntryUrl = 'https://aula.proyectocompas.app/';

export const launchOfferVisible = process.env.NEXT_PUBLIC_COMPAS_LAUNCH_2027_OFFER === '1';
