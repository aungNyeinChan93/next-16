import React from "react";
import { recipeImages } from "./utils";

const TestClient = async () => {
  const data = await recipeImages();
  return (
    <React.Fragment>
      <main>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {data?.map((i: any) => (
            <div className="">
              <img src={i} />
            </div>
          ))}
        </div>
      </main>
    </React.Fragment>
  );
};

export default TestClient;
