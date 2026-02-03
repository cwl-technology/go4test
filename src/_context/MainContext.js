"use client";

import React, { createContext, useState } from "react";

export const MainContext = createContext();

export const MainProvider = ({ children }) => {
    const [isToggleOpen, setIsToggleOpen] = useState(false);
    const [saleBar, setSaleBar] = useState(true);

    return (
        <MainContext.Provider
            value={{
                isToggleOpen,
                setIsToggleOpen,
                saleBar,
                setSaleBar
            }}
        >
            {children}
        </MainContext.Provider>
    );
};
