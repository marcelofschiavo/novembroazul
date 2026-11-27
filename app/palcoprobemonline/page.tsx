"use client";

import { TemaProvider } from "@/components/ui/TemaProvider";
import { MotorPalco } from "@/components/palco/MotorPalco";
import { SEQUENCIA_PROBEM_ONLINE, CHAVE_POSICAO_PROBEM_ONLINE } from "@/lib/palco";
import { KIT_PROBEM_PALCO_ONLINE } from "@/conteudo/probemOnline";

/**
 * Palestra on-line da Probem (Teams): a história como fio condutor, uma ideia
 * por slide, interação pelo chat. Logo do cliente no rodapé.
 */
export default function PaginaPalcoProbemOnline() {
  return (
    <TemaProvider tema="palco">
      <MotorPalco sequencia={SEQUENCIA_PROBEM_ONLINE} chavePosicao={CHAVE_POSICAO_PROBEM_ONLINE} kit={KIT_PROBEM_PALCO_ONLINE} />
    </TemaProvider>
  );
}
