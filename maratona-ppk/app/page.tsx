"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const quizQuestions = [
  {
    question: "Qual é a principal função da flora vaginal saudável?",
    options: [
      "Aumentar a fertilidade",
      "Prevenir infecções",
      "Regular o ciclo menstrual",
      "Produzir hormônios"
    ],
    correctAnswer: 1
  },
  {
    question: "O uso frequente de roupas apertadas e sintéticas pode...",
    options: [
      "Reduzir o risco de infecções",
      "Aumentar a transpiração e favorecer infecções",
      "Melhorar a circulação",
      "Não causar nenhum efeito"
    ],
    correctAnswer: 1
  },
  {
    question: "Qual desses hábitos ajuda a manter a saúde íntima?",
    options: [
      "Lavar a região com sabonete comum",
      "Usar duchas vaginais diariamente",
      "Usar sabonete íntimo adequado e roupas leves",
      "Utilizar perfume íntimo"
    ],
    correctAnswer: 2
  },
  {
    question: "Quando devo procurar um profissional de saúde para sintomas íntimos?",
    options: [
      "Apenas se houver dor intensa",
      "Apenas se durar mais de uma semana",
      "Sempre que houver desconforto persistente ou anormalidades",
      "Nunca, a automedicação é suficiente"
    ],
    correctAnswer: 2
  },
  {
    question: "Qual dos seguintes produtos é mais indicado para a higiene íntima diária?",
    options: [
      "Sabonete comum perfumado",
      "Sabonete íntimo com pH adequado",
      "Desodorante íntimo",
      "Álcool em gel"
    ],
    correctAnswer: 1
  }
];

export default function Page() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [name, setName] = useState("");

  const handleAnswer = (index: number) => {
    if (step > 0 && step <= quizQuestions.length) {
      const currentQuestion = quizQuestions[step - 1];
      if (index === currentQuestion.correctAnswer) {
        setScore(score + 1);
      }
    }
    setStep(step + 1);
  };

  return (
    <div className="min-h-screen bg-[#FFF5F5] flex flex-col items-center justify-center p-4">
      <Card className="max-w-xl w-full shadow-2xl rounded-2xl border-0 bg-white">
        <CardContent className="p-6 text-center">
          {step === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h1 className="text-3xl font-bold text-[#D1001C]">
                Dê play no seu verão 🌞
              </h1>
              <p className="text-gray-700">
                Participe da Maratona da PPK e concorra a brindes exclusivos!
              </p>
              <Input
                placeholder="Digite seu nome para começar"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Button
                disabled={!name}
                className="bg-[#D1001C] hover:bg-[#A80016] text-white"
                onClick={() => setStep(1)}
              >
                Começar
              </Button>
            </motion.div>
          ) : step <= quizQuestions.length ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h2 className="text-xl font-semibold text-[#D1001C]">
                {quizQuestions[step - 1].question}
              </h2>
              <div className="grid gap-2">
                {quizQuestions[step - 1].options.map((opt, idx) => (
                  <Button
                    key={idx}
                    className="bg-white border border-[#D1001C] text-[#D1001C] hover:bg-[#FFE5E5]"
                    onClick={() => handleAnswer(idx)}
                  >
                    {opt}
                  </Button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-[#D1001C]">
                Parabéns, {name}! 🎉
              </h2>
              <p className="text-gray-700">
                Você acertou {score} de {quizQuestions.length} perguntas.
              </p>
              <p className="text-[#D1001C] font-semibold">
                Clique abaixo para gerar seu cupom exclusivo!
              </p>
              <Button className="bg-[#D1001C] hover:bg-[#A80016] text-white">
                Gerar Cupom
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
