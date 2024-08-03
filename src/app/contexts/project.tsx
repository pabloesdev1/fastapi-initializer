"use client";

import { createContext, useState, useContext, ReactNode } from 'react';

interface FastAPIProjectContextProps {
    projectName: string;
    projectDescription: string;
    dependencies: Object[];
    setProjectName: (projectName: string) => void;
    setProjectDescription: (projectDescription: string) => void;
    setDependencies: (dependencies: Object[]) => void;
}

const FastAPIProjectContext = createContext<FastAPIProjectContextProps | undefined>(undefined);

export const FastAPIProjectProvider = ({ children }: { children: ReactNode }) => {
    const [projectName, setProjectName] = useState<string>('my-fastapi-app');
    const [projectDescription, setProjectDescription] = useState<string>('FastAPI app built usign FastAPI Initializr');
    const [dependencies, setDependencies] = useState<Object[]>([
        {
            "name": "fastapi",
            "summary": "FastAPI framework, high performance, easy to learn, fast to code, ready for production",
            "version": "0.111.1"
        }
    ]);

    return (
        <FastAPIProjectContext.Provider
            value={{
                projectName,
                projectDescription,
                dependencies,
                setProjectName, setProjectDescription, setDependencies
            }}
        >
            {children}
        </FastAPIProjectContext.Provider>
    );


}

export const useFastAPIProjectContext = () => {
    const context = useContext(FastAPIProjectContext);
    if (!context) {
        throw new Error('FastAPIProjectContext must be used within a FastAPIProjectProvider');
    }
    return context;
};
