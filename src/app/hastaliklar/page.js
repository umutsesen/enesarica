import Link from 'next/link';
import ConditionIndex from './ConditionIndex';
import { createPageMetadata } from '@/lib/metadata';

const path = '/hastaliklar';
const title = 'Hastalık Rehberi ve Fizyoterapi Yazıları | Enes Arıca';
const description = 'Fizyoterapist Enes Arıca’nın boyun, bel, omuz ve spor yaralanmaları üzerine yazılarını sorularınıza göre keşfedin.';
export const metadata = createPageMetadata({ title, description, path });

export default function Conditions() {
  return (
    <>
      <header className="condition-head">
        <Link href="/">Ana sayfa</Link>
        <h1>Hareket ve sağlık rehberi</h1>
        <p>{description}</p>
        <Link href="/hakkimda">Fizyoterapist Enes Arıca</Link>
      </header>
      <div className="condition-shell">
        <p className="condition-intent">Sorulardan birini seçerek ilgili yazıyı açabilirsiniz. Yazılar genel bilgi verir. Kişisel değerlendirme ve tanı için hekiminize danışın.</p>
        <ConditionIndex />
        <Link className="condition-next" href="/blog">Diğer yazılarım →</Link>
      </div>
    </>
  );
}
