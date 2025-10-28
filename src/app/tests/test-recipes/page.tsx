"use client";

import React, { use } from "react";
import { recipeImages } from "../test-client/utils";
import Image from "next/image";

const TestRecipesPage = () => {
  const recipes = use(recipeImages());
  return (
    <React.Fragment>
      <main className="">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-red-500">
          {Array.isArray(recipes) &&
            recipes?.map((recipe) => (
              <div key={recipe} className="w-20 h-20">
                <Image width={20} height={20} src={recipe} alt={"img"} />
              </div>
            ))}
        </div>
      </main>
    </React.Fragment>
  );
};

export default TestRecipesPage;
