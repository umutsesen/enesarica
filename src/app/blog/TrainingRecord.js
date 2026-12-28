'use client';

export default function TrainingRecord({ fields }) {
  function printRecord() {
    const root = document.documentElement;
    root.dataset.printRecord = 'true';
    const reset = () => { delete root.dataset.printRecord; };
    window.addEventListener('afterprint', reset, { once: true });
    window.print();
  }

  return (
    <section className="training-record" aria-labelledby="record-title">
      <h2 id="record-title">Ağırlık antrenmanı günlüğü</h2>
      <p>Her hareket için ayrı bir sayfa kullanabilirsiniz. Bu sayfa yalnızca yaptığınız çalışmayı kaydetmek içindir.</p>
      <ul>
        {fields.map(field => <li key={field}>{field}</li>)}
      </ul>
      <button type="button" onClick={printRecord}>Boş sayfayı yazdır</button>
    </section>
  );
}
