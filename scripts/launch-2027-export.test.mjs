import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../dist/server/index.js';

const showOffer = process.env.NEXT_PUBLIC_COMPAS_LAUNCH_2027_OFFER === "1";
const req = (path) => worker.fetch(new Request(`https://example.invalid${path}`));

test('local static Worker serves the public terms and routes', async () => {
  for (const path of ['/','/soluciones','/compas-one','/compas-ia','/compas-academy','/compas-creators','/terminos']) {
    const response = await req(path);
    assert.equal(response.status,200,path);
    assert.match(response.headers.get('content-type'),/^text\/html/,path);
    assert.match(response.headers.get('cache-control'),/must-revalidate/,path);
  }
  assert.equal((await req('/ruta-no-existe')).status,404);
});
test('exported home has only the approved plan cards, offer safeguards and no checkout', async () => {
  const html = await (await req('/')).text();
  if (!showOffer) {
    assert.doesNotMatch(html,/id="planes"|data-plan-id=|href="#planes"/);
    return;
  }
  assert.match(html,/id="planes"/);
  const section = html.split('id="planes"')[1].split('</section>')[0];
  assert.deepEqual([...section.matchAll(/data-plan-id="([^"]+)"/g)].map((m)=>m[1]),['essential_2027','growth_2027','evolution_2027']);
  for(const s of ['990','2,490','4,990','IVA incluido','KPIs <!-- -->avanzados','Personalización inicial de CRM','Dashboard empresarial','Configuración inicial de KPIs','18,000','9,000','22,410','7,470','pendiente de validación','https://aula.proyectocompas.app/']) {
    assert.ok(section.includes(s),s);
  }
  assert.doesNotMatch(section,/buy\.stripe\.com|checkout\.stripe\.com/i);
  assert.doesNotMatch(html,/¿Puedo contratar solamente una solución\?/);
});
test('business solution routes refer to the one comparison; academy is distinct', async () => {
  for (const path of ['/soluciones','/compas-one','/compas-ia']) {
    const html = await (await req(path)).text();
    if (showOffer) assert.match(html,/href="\/#planes"/,path);
    else assert.doesNotMatch(html,/href="\/#planes"/,path);
  }
  const academy = await (await req('/compas-academy')).text();
  assert.match(academy,/href="https:\/\/aula\.proyectocompas\.app\/"/);
});

test('export includes the existing sales widget adapter and diagnostic fallback', async () => {
  const adapter = await req('/agent-compas.js?v=5');
  assert.equal(adapter.status,200);
  assert.match(adapter.headers.get('content-type'),/^text\/javascript/);
  assert.match(await adapter.text(),/Agente de Ventas Compás/);
  const html = await (await req('/')).text();
  if (showOffer) assert.match(html,/href="#elige" data-compas-agent="sales" data-compas-product="diagnostico"/);
  assert.match(html,/id="elige"/);
});
