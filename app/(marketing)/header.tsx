// app/(marketing)/header.tsx
"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import {
  ClerkLoaded,
  ClerkLoading,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export const Header = () => {
  return (
    <header className="h-20 w-full border-b-2 border-slate-200 px-4 flex items-center justify-between">
      {/* Logo + nombre */}
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center text-2xl text-white">
          😶‍🌫️
        </div>
        <span className="font-semibold text-lg text-emerald-600">
          Neuroaprendizaje de los verbos irregulares
        </span>
      </div>

      {/* Zona derecha: auth */}
      <div className="flex items-center gap-4">
        {/* Mientras Clerk carga */}
        <ClerkLoading>
          <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
        </ClerkLoading>

        {/* Cuando Clerk ya está listo */}
        <ClerkLoaded>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button size="lg" variant="ghost">
                Login
              </Button>
            </SignInButton>
          </SignedOut>
        </ClerkLoaded>
      </div>
    </header>
  );
};
