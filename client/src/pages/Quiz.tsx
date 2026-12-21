import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { quizQuestions, calculateDiagnosis, diagnosisResults, diagnosisLadder } from "@/data/quizData";
import { Button } from "@/components/ui/button";
import QuizResult from "@/components/QuizResult";
import { track } from "@/lib/tracker";
import { ArrowRight, Layers } from "lucide-react";
import Marca from "@/components/Marca";
import HERO_IMAGE from "@/assets/presenca.webp";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const handleAnswer = (points: number) => {
    const newScore = score + points;
    setScore(newScore);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
      const diagId = calculateDiagnosis(newScore);
      track('quiz_completed', diagnosisResults[diagId]?.name);
    }
  };

  const handleStartQuiz = () => {
    setShowIntro(false);
    track('quiz_started');
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setShowIntro(true);
  };

  const diagnosisId = calculateDiagnosis(score);
  const diagnosis = diagnosisResults[diagnosisId];

  return (
    <div className="quiz-page">
      <AnimatePresence mode="wait">
        {showIntro && (
          <motion.main key="intro" className="capa" initial={false} exit={{ opacity: 0 }} transition={{ duration: 0.24 }}>
            <div className="capa-foto">
              <img src={HERO_IMAGE} fetchPriority="high" alt="" width="1254" height="1254" />
            </div>
            <Marca />
            <div className="capa-texto">
              <h1>O seu magnetismo <em>virou repulsão?</em></h1>
              <p className="capa-resumo">
                O diagnóstico visceral que revela os padrões invisíveis que estão sabotando o seu valor e te deixando intocável.
              </p>
              <div className="capa-acao">
                <Button onClick={handleStartQuiz} className="btn-primary">
                  Iniciar Raio-X <ArrowRight className="size-5" aria-hidden="true" />
                </Button>
                <span><Layers size={17} aria-hidden="true" />{quizQuestions.length} perguntas</span>
              </div>
              <p className="capa-nota">
                <strong>Antes de começar, responda com brutalidade.</strong>{" "}
                Este teste não acaricia o seu ego. Ele expõe o seu padrão quando as máscaras caem. Ninguém vai ver. Mas você não poderá mais ignorar.
              </p>
            </div>
          </motion.main>
        )}

        {!showIntro && !showResult && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="perguntas"
          >
            <div className="perguntas-conteudo">
              <Marca />
              <div className="progresso">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-foreground/85">
                    Pergunta {currentQuestion + 1} de {quizQuestions.length}
                  </span>
                  <span className="text-sm text-primary font-semibold">
                    {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
                  </span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="pergunta">
                  {quizQuestions[currentQuestion].question}
                </h2>

                <div className="alternativas">
                  {quizQuestions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * (index + 1), duration: 0.4 }}
                      onClick={() => handleAnswer(option.score)}
                      className="opcao"
                    >
                      <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                      {option.text}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {showResult && (
          <QuizResult
            diagnosis={diagnosis}
            score={score}
            onRestart={handleRestartQuiz}
            diagnosisLadder={diagnosisLadder}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
