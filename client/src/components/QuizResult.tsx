import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Marca from "@/components/Marca";
import RESULTADO_IMAGE from "@/assets/reflexo.webp";

interface DiagnosisResult {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  mainSignals: string[];
  impact: string;
  guidance: string;
  color: string;
}

interface DiagnosisLadder {
  level: number;
  name: string;
  description: string;
}

interface QuizResultProps {
  diagnosis: DiagnosisResult;
  score: number;
  onRestart: () => void;
  diagnosisLadder: DiagnosisLadder[];
}

export default function QuizResult({
  diagnosis,
  score,
  onRestart,
  diagnosisLadder,
}: QuizResultProps) {
  const [, navigate] = useLocation();

  const handleGoToOffer = () => {
    window.scrollTo(0, 0);
    navigate("/oferta");
  };

  return (
    <div className="resultado">
      <div className="max-w-6xl mx-auto">
        <Marca />
        {/* Result Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="cabecalho-resultado"
        >
          <h1 className="titulo-resultado">
            Seu Resultado
          </h1>
          <p className="placar">
            Pontuação: {score} de 20
          </p>
        </motion.div>

        {/* Main Diagnosis */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center"
        >
          <div className="resultado-foto">
            <img
              src={RESULTADO_IMAGE}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <div
              className="w-16 h-px mb-5 bg-primary"
            />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
              {diagnosis.name}
            </h2>
            {diagnosis.tagline && (
              <p className="text-lg font-semibold mb-4 text-primary">
                {diagnosis.tagline}
              </p>
            )}
            <p className="text-lg text-foreground/90 mb-8">
              {diagnosis.description}
            </p>

            <div className="mb-8">
              <h3 className="sinais-titulo">
                Seus Principais Sinais:
              </h3>
              <ul className="space-y-3">
                {diagnosis.mainSignals.map((signal, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start"
                  >
                    <span
                      className="size-1.5 rotate-45 mt-2 mr-4 flex-shrink-0 bg-primary"
                    />
                    <span className="text-foreground/80">{signal}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Impact and Guidance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          <div className="bg-secondary/50 p-8 rounded-lg border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Como Você é Percebida
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              {diagnosis.impact}
            </p>
          </div>

          <div className="bg-secondary/50 p-8 rounded-lg border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Seu Próximo Passo
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              {diagnosis.guidance}
            </p>
          </div>
        </motion.div>

        {/* Diagnosis Ladder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            A Escada de Evolução
          </h3>
          <div className="space-y-3">
            {diagnosisLadder.map((level, index) => {
              const isCurrentLevel = diagnosis.name === level.name;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    isCurrentLevel
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary/30 hover:border-primary/50"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 justify-between">
                    <div>
                      <p className="text-sm text-foreground/60">Nível {level.level}</p>
                      <p className="text-lg font-semibold text-foreground">
                        {level.name}
                      </p>
                      <p className="text-sm text-foreground/70">
                        {level.description}
                      </p>
                    </div>
                    {isCurrentLevel && (
                      <span className="text-primary font-bold text-sm">
                        VOCÊ ESTÁ AQUI
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Transition Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-secondary/50 p-8 md:p-12 rounded-lg border border-border mb-12"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">
            O Que Vem Agora
          </h3>
          <p className="text-lg text-foreground/80 leading-relaxed mb-6">
            Seu resultado não mostra falta de valor. Mostra o modo como esse valor está sendo comunicado. Quando a proteção vira identidade, o magnetismo diminui. A boa notícia é que isso pode ser ajustado. Veja agora como corrigir os sinais que estão reduzindo sua leveza, sua receptividade e a forma como você é percebida.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col md:flex-row gap-6 justify-center"
        >
          <Button
            onClick={handleGoToOffer}
            className="btn-primary text-lg"
          >
            Acessar a Rota de Fuga
          </Button>
          <Button
            onClick={onRestart}
            variant="outline"
            className="btn-reiniciar"
          >
            Refazer Diagnóstico
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
