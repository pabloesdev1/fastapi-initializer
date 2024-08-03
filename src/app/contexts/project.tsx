"use client";

import { createContext, useState, useContext, ReactNode } from 'react';

interface FastAPIProjectContextProps {
    projectName: string;
    projectDescription: string;
    projectType: string;
    pythonVersion: string;
    dependencies: Object[];
    features: Object,
    projectFilesStructure: Object,
    setProjectName: (projectName: string) => void;
    setProjectDescription: (projectDescription: string) => void;
    setPythonVersion: (pythonVersion: string) => void;
    setProjectType: (projectType: string) => void;
    setDependencies: (dependencies: Object[]) => void;
    setFeatures: (features: Object) => void;
    setProjectFilesStructure: (projectFilesStructure: Object) => void;
}

const FastAPIProjectContext = createContext<FastAPIProjectContextProps | undefined>(undefined);

export const FastAPIProjectProvider = ({ children }: { children: ReactNode }) => {
    const [projectName, setProjectName] = useState<string>('my-fastapi-app');
    const [projectDescription, setProjectDescription] = useState<string>('FastAPI app built usign FastAPI Initializr');
    const [projectType, setProjectType] = useState<string>("pip");
    const [pythonVersion, setPythonVersion] = useState<string>("3.12");
    const [dependencies, setDependencies] = useState<Object[]>([
        {
            "name": "fastapi",
            "summary": "FastAPI framework, high performance, easy to learn, fast to code, ready for production",
            "version": "0.112.0"
        },
        {
            "name": "uvicorn",
            "summary": "The lightning-fast ASGI server",
            "version": "0.30.5"
        }
    ]);
    const [features, setFeatures] = useState<Object>(
        {
            "Item": {
                "fields": [
                    { "name": "id", "type": "integer" },
                    { "name": "name", "type": "string" },
                    { "name": "description", "type": "string" },
                ],
                "methods": ["get", "post", "put", "delete"]
            }
        }
    );
    const [projectFilesStructure, setProjectFilesStructure] = useState<Object>({});

    return (
        <FastAPIProjectContext.Provider
            value={{
                projectName,
                projectDescription,
                pythonVersion,
                projectType,
                dependencies,
                features,
                projectFilesStructure,
                setProjectName, setProjectDescription, setPythonVersion, setProjectType, setDependencies, setFeatures, setProjectFilesStructure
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
