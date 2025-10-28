import Navbar from "@/components/share/Navbar";
import React, { ReactNode } from "react";

const AuthenticateLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <React.Fragment>
      <main className="bg-indigo-100  min-h-screen">
        <Navbar />
        {children}
      </main>
    </React.Fragment>
  );
};

export default AuthenticateLayout;
