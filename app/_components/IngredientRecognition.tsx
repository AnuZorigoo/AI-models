import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileSpreadsheet, RotateCw, Sparkles } from "lucide-react";

export const IngredientRecognition = () => {
  return (
    <div className="flex items-center flex-col mt-10 gap-4 w-145">
      <div className="flex justify-between w-full max-w-2xl items-center p-4 mt-8  rounded-lg">
        <p className="flex gap-2 text-xl font-semibold items-center">
          <Sparkles /> Ingredient recognition
        </p>
        <Button variant={"outline"}>
          <RotateCw className="text-gray-400" />
        </Button>
      </div>
      <p className="text-[14px] text-[#71717A] w-full">
        Describe the food, and AI will detect the ingredients.
      </p>
      <div className="flex flex-col justify-end items-end w-full gap-2">
        <Input
          placeholder="Орц тодорхойлох"
          className="h-31 flex justify-start items-start p-4 w-full max-w-2xl"
        ></Input>
        <Button className="bg-primary w-23.5" variant={"default"}>
          Generate
        </Button>
      </div>
      <div className="w-full flex flex-col gap-2 max-w-2xl mt-8 p-4 ">
        <p className="text-xl font-semibold flex gap-2 items-center">
          <FileSpreadsheet /> Identified Ingredients
        </p>
        <p className="text-[14px] text-[#71717A]">
          First, enter your text to recognize an ingredients.
        </p>
      </div>
    </div>
  );
};
