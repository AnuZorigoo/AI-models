"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FileSpreadsheet,
  FileText,
  Loader2,
  RotateCw,
  Sparkles,
} from "lucide-react";

import { pipeline } from "@huggingface/transformers";
import React, { useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type TextGenOut = Array<{ generated_text: string }>;

export function IngredientRecognition() {
  const [text, setText] = useState("");
  const [resultText, setResultText] = useState<string | null>(null);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const generatorRef = useRef<any>(null);

  const handleReset = () => {
    setText("");
    setResultText(null);
    setIngredients([]);
    setIsLoading(false);
    setIsModelLoading(false);
  };

  const handleGenerate = async () => {
    if (!text.trim()) return;

    setIsLoading(true);
    try {
      // 1) load model once
      if (!generatorRef.current) {
        setIsModelLoading(true);
        generatorRef.current = await pipeline(
          "text-generation",
          "HuggingFaceTB/SmolLM2-135M-Instruct",
        );
        setIsModelLoading(false);
      }

      // 2) prompt (ingredients list only)
      const prompt = `
You are an ingredient extractor.

From the food description below, output ONLY a valid JSON array of ingredient names.

Rules:
- No explanation
- No extra text
- No sentences
- Only JSON array

Food: ${text}
`;

      const output = (await generatorRef.current(prompt, {
        max_new_tokens: 120,
        temperature: 0.2,
      })) as TextGenOut;

      console.log({ output });

      const generated = output?.[0]?.generated_text ?? "";
      setResultText(generated);

      // 3) parse ingredients (JSON array if possible)
      function parseIngredients(text: string): string[] {
        // JSON массив хайна
        const match = text.match(/\[[^\]]*\]/);

        if (!match) return [];

        try {
          const arr = JSON.parse(match[0]);
          if (Array.isArray(arr)) {
            return arr.map((x) => String(x).trim()).filter(Boolean);
          }
        } catch (e) {
          console.error("JSON parse error:", e);
        }

        return [];
      }
    } catch (error) {
      console.error("Error recognizing ingredients:", error);
      setResultText("Error recognizing ingredients. Please try again.");
      setIngredients([]);
      setIsModelLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center flex-col mt-10 gap-4 w-full">
      {/* Header */}
      <div className="flex justify-between w-full max-w-2xl items-center p-4 mt-8 rounded-lg">
        <p className="flex gap-2 text-xl font-semibold items-center">
          <Sparkles /> Ingredient recognition
        </p>
        <Button variant="outline" onClick={handleReset}>
          <RotateCw className="text-gray-400" />
        </Button>
      </div>

      <p className="text-[14px] text-[#71717A] w-full max-w-2xl">
        Describe the food, and AI will detect the ingredients.
      </p>

      {/* Input */}
      <div className="flex flex-col justify-end items-end w-full gap-2 max-w-2xl">
        <Card className="w-full">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Food description</Label>
                <Input
                  placeholder="Жишээ: Гурилтай шөл, үхрийн мах, лууван, төмс..."
                  className="h-14 p-4"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Button
          className="bg-zinc-800 hover:bg-zinc-700"
          onClick={handleGenerate}
          disabled={!text.trim() || isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isModelLoading ? "Loading model..." : "Analyzing..."}
            </>
          ) : (
            "Generate"
          )}
        </Button>
      </div>

      {/* Result */}
      <div className="w-full flex flex-col gap-2 max-w-2xl mt-8 p-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5" />
            <h3 className="text-lg font-semibold">Identified Ingredients</h3>
          </div>
          {resultText}
          {ingredients.length > 0 ? (
            <ul className="list-disc pl-5 bg-muted p-4 rounded-lg">
              {resultText}
              {ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No ingredients detected yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function parseIngredients(text: string): string[] {
  // JSON array хамгийн түрүүнд хайна: ["a","b"]
  const match = text.match(/\[[\s\S]*?\]/);
  if (match) {
    try {
      const arr = JSON.parse(match[0]);
      if (Array.isArray(arr)) {
        return arr
          .map((x) => String(x).trim())
          .filter(Boolean)
          .slice(0, 30);
      }
    } catch {
      // ignore
    }
  }

  // fallback: мөр мөрөөр нь салгаад bullets/дугаарлалтыг цэвэрлэнэ
  return text
    .split("\n")
    .map((s) => s.replace(/^[-*\d.)\s]+/, "").trim())
    .filter((s) => s.length > 0)
    .slice(0, 30);
}
