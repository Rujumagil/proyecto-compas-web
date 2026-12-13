import { commercialPlans, conversationTerms, count, education, implementation, launchDate, mxn, studentBenefit } from '../lib/launch-2027-offer.mjs';

const publishedDate = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(launchDate));

export default function LaunchPlans({ academyUrl }) {
  const benefit = studentBenefit;
  return (
    <section className="section shell" id="planes" aria-labelledby="planes-title">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow dark">Lanzamiento previsto · {publishedDate}</p>
          <h2 id="planes-title">Tres planes. Un ecosistema inteligente.</h2>
        </div>
        <p>Mensualidades en pesos mexicanos con IVA incluido. Consulta disponibilidad y condiciones antes de contratar.</p>
      </div>
      <div className="launchPlanGrid">
        {commercialPlans.map((plan) => (
          <article key={plan.id} data-plan-id={plan.id} className="launchPlanCard">
            <h3>{plan.name}</h3>
            <p><strong>{mxn(plan.monthlyMxn)} / mes</strong> · IVA incluido</p>
            <ul>
              <li>ANDY y {count(plan.specialists)} {plan.specialists === 1 ? 'especialista adicional' : 'especialistas adicionales'}</li>
              <li>{count(plan.externalConversations)} conversaciones externas al mes</li>
              <li>{count(plan.externalReplies)} respuestas externas al mes</li>
              <li>{count(plan.internalQueries)} consultas internas al mes</li>
              <li>{count(plan.delegatedTasks)} tareas delegadas al mes</li>
              <li>{count(plan.campaigns)} {plan.campaigns === 1 ? 'campaña simultánea' : 'campañas simultáneas'} · {count(plan.users)} usuarios</li>
              <li>CRM {plan.crm} · KPIs {plan.kpis}</li>
              {plan.annualImplementation && <li>Implementación inicial incluida con contrato de {implementation.annualCommitmentMonths} meses</li>}
            </ul>
            <a className="button buttonPrimary" href="#elige" data-compas-agent="sales" data-compas-product="diagnostico">Consultar {plan.name}</a>
          </article>
        ))}
      </div>
      <p>Una conversación externa contempla hasta {conversationTerms.maxReplies} respuestas de IA dentro de una ventana de {conversationTerms.windowHours} horas. Los planes no autorizan autonomía adicional ni cargos automáticos por excedentes.</p>
      <div className="launchPlanConditions">
        <article>
          <h3>Implementación para Growth y Evolution</h3>
          <p>Incluida con contrato de {implementation.annualCommitmentMonths} meses para este alcance:</p>
          <ul>{implementation.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>Sin permanencia: referencia de {mxn(implementation.referenceMxn)} y descuento del {implementation.discountPercent}%, para una implementación de {mxn(implementation.monthlySetupMxn)}, sujeta a validar el alcance en la cotización. IVA incluido.</p>
          <p>El dominio, el presupuesto publicitario y los servicios externos no están incluidos. Los desarrollos especiales se cotizan por separado; no son un cuarto plan.</p>
        </article>
        <article>
          <h3>Formación independiente: Compás Evo 360</h3>
          <p>Consulta los <a href={academyUrl}>paquetes educativos de Evo 360</a>. La formación dura {education.durationDays} días; el repaso permanente del contenido adquirido está previsto para lanzamiento y pendiente de validación. La formación no incluye licencias empresariales.</p>
          <h4>Beneficio Growth previsto para estudiantes elegibles</h4>
          <p>Contrato de {benefit.commitmentMonths} meses: {mxn(benefit.monthlyMxn)}/mes durante los primeros {benefit.months} meses; después {mxn(benefit.regularMonthlyMxn)}/mes. Total anual {mxn(benefit.annualTotalMxn)}; ahorro {mxn(benefit.annualSavingsMxn)}. IVA incluido.</p>
          <p>Descuento opcional del {benefit.discountPercent}% sobre el plan base durante los primeros {benefit.months} meses, sujeto a verificación de elegibilidad. No acumulable ni aplicable a recargas, especialistas adicionales o servicios externos.</p>
          <p>La consulta no contrata, activa ni realiza cargos.</p>
        </article>
      </div>
    </section>
  );
}
