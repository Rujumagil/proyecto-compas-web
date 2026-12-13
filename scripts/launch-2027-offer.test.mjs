import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { academyEntryUrl, commercialPlans, conversationTerms, education, implementation, studentBenefit } from '../app/lib/launch-2027-offer.mjs';

test('snapshot pins the exact upstream candidate blob', () => {
  const bytes = readFileSync(new URL('../app/lib/launch-2027-catalog-candidate.json', import.meta.url));
  assert.equal(createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'), '47e4d589c4bab634e1a29eb5a648aad607192da5');
});
test('three 2027 plans present the approved monthly amounts and exact quotas', () => {
  assert.deepEqual(commercialPlans.map((p)=>[p.id,p.monthlyMxn,p.specialists,p.externalConversations,p.externalReplies,p.internalQueries,p.delegatedTasks,p.campaigns,p.users]), [
    ['essential_2027',990,1,100,1000,300,50,1,2],
    ['growth_2027',2490,5,500,5000,1000,250,5,5],
    ['evolution_2027',4990,10,2000,20000,3000,1000,15,15],
  ]);
  assert.ok(commercialPlans.every((p)=>p.andy && p.includesVat && p.billingType === 'recurring' && p.billingInterval === 'month' && p.billingIntervalCount === 1));
  assert.deepEqual(commercialPlans.map((p)=>[p.crm,p.kpis]), [
    ['básico','básicos'],['personalizado','personalizados'],['avanzado','avanzados'],
  ]);
  assert.deepEqual(conversationTerms, { maxReplies: 10, windowHours: 24 });
});
test('implementation scope, terms and eligible plans are represented without enabling purchase', () => {
  assert.deepEqual(commercialPlans.map((p)=>p.annualImplementation),[false,true,true]);
  assert.deepEqual(implementation.eligiblePlans,['growth','evolution']);
  assert.equal(implementation.annualCommitmentMonths,12);
  assert.equal(implementation.annualSetupMxn,0);
  assert.equal(implementation.referenceMxn,18000);
  assert.equal(implementation.monthlySetupMxn,9000);
  assert.equal(implementation.discountPercent,50);
  assert.equal(implementation.includes.length,6);
  assert.equal(implementation.setupCheckoutEnabled,false);
});
test('student schedule totals reconcile and education is separate', () => {
  assert.equal(studentBenefit.plan,'growth');
  assert.equal(studentBenefit.commitmentMonths,12);
  assert.equal(studentBenefit.months,6);
  assert.equal(studentBenefit.monthlyMxn,1245);
  assert.equal(studentBenefit.regularMonthlyMxn,2490);
  assert.equal(studentBenefit.annualTotalMxn,22410);
  assert.equal(studentBenefit.annualSavingsMxn,7470);
  assert.equal(studentBenefit.optional,true);
  assert.equal(studentBenefit.paidStudentRequired,true);
  assert.equal(studentBenefit.requiresServerEligibility,true);
  assert.equal(studentBenefit.stackable,false);
  assert.equal(studentBenefit.appliesTo,'base_plan_only');
  assert.equal(studentBenefit.checkoutEnabled,false);
  assert.equal(education.durationDays,90);
  assert.deepEqual(education.plans.map(p=>[p.code,p.priceMxn,p.courses]),[['organiza',2990,1],['implementa',5990,5],['dirige',12490,11]]);
  const implementa=education.plans.find(p=>p.code==='implementa');
  assert.deepEqual([implementa.cashMxn,implementa.installmentsTotalMxn,implementa.installmentCount],[5990,5990,3]);
  assert.equal(implementa.installmentsCheckoutEnabled,false);
  assert.equal(implementa.installmentsRequiresEligibleCard,true);
  assert.equal(implementa.installmentMode,'stripe_mx_native_msi');
  assert.equal(academyEntryUrl,'https://aula.proyectocompas.app/');
});
