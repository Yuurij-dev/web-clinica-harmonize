// Curvas brancas do painel, em coordenadas do layout (1003 x 986).
export const WIDTH = 1003;
export const HEIGHT = 986;
export const CURVES = "M245 0C243 70 246 120 238 175C215 320 120 420 0 492M710 0C690 50 697 100 692 150C675 310 560 420 420 442C360 450 300 436 250 437C150 442 70 470 0 527M1003 345C940 430 860 480 770 515C720 535 660 540 600 530C540 522 430 525 370 550C260 595 225 690 221 780C217 860 215 920 213 986M1003 453C880 478 825 505 770 558C710 618 688 710 686 800C684 870 681 930 680 986";

// Fundo roxo estático (degradê + curvas). Os filhos são desenhados por cima.
export function BrandBackdrop({ children }: { children?: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="brand-gradient absolute inset-0" />
      <svg className="absolute inset-0 h-full w-full text-white/50" fill="none" preserveAspectRatio="xMidYMid slice" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <path d={CURVES} stroke="currentColor" strokeWidth="1.2" />
      </svg>
      {children}
    </div>
  );
}
