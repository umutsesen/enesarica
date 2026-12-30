'use client';

import usePrintSection from '../components/usePrintSection';

export default function TrainingRecord({ fields }) {
  const printRecord = usePrintSection('printRecord');

  return (
    <section id="antrenman-formu" tabIndex={-1} className="training-record" aria-labelledby="record-title">
      <h2 id="record-title">Ağırlık antrenmanı günlüğü</h2>
      <p>Her hareket için ayrı bir sayfa kullanabilirsiniz. Bu sayfa yalnızca yaptığınız çalışmayı kaydetmek içindir.</p>
      <ul>
        {fields.map(field => <li key={field}>{field}</li>)}
      </ul>
      <button type="button" onClick={printRecord}>Antrenman formunu yazdır</button>
    </section>
  );
}
