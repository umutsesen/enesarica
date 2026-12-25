'use client';

import Link from 'next/link';

const items = [
  "Antrenmana katılma ve maça çıkma kararları nasıl ayrılıyor?",
  "Hangi aşamada hekim kontrolü gerekiyor?",
  "Antrenörümle hangi sınırları paylaşmalıyım?",
  "Bir sonraki görüşme için neleri not edeyim?"
];

export default function Checklist() {
  function printList() {
    const root = document.documentElement;
    root.dataset.printList = "true";
    const reset = () => { delete root.dataset.printList; };
    window.addEventListener("afterprint", reset, { once: true });
    window.print();
  }

  return (
    <section className="worksheet" aria-labelledby="sheet-title">
      <div className="sheet-layout">
        <div>
          <h2 id="sheet-title">Sahaya dönüşü konuşurken</h2>
          <p>Görüşmede sormak istediklerinizi işaretleyin. Tam listeyi kâğıda da alabilirsiniz.</p>
          <Link href="/calisma-alanlari/spor-yaralanmalari">Spora dönüş rehberi →</Link>
        </div>
        <div>
          {items.map(item => (
            <label key={item}>
              <input type="checkbox" autoComplete="off" />
              <span>{item}</span>
            </label>
          ))}
          <div className="sheet-bottom">
            <small>Seçimleriniz siteye gönderilmez.</small>
            <button type="button" onClick={printList}>Listeyi yazdır</button>
          </div>
        </div>
      </div>
    </section>
  );
}
