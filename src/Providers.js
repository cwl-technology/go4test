"use client";

import React from "react";
import { MainProvider } from "./_context/MainContext";
import { SessionProvider } from "next-auth/react";

export function Providers({ children }) {
    return (
        <SessionProvider>
            <MainProvider>
                {children}
            </MainProvider>
        </SessionProvider>
    );
}
