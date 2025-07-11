"use client";

import { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Dependencie = {
    name: string;
    summary: string;
    version: string;
};

interface FastAPIProjectContextProps {
    projectName: string;
    projectDescription: string;
    projectType: string;
    pythonVersion: string;
    fastapiVersion: string;
    includeOAuth2: boolean,
    includeDatabase: boolean,
    includeObservability: boolean,
    dockerizeApp: boolean,
    includeCICD: boolean,
    dependencies: Dependencie[];
    features: Object,
    projectFilesStructure: Object,
    previousFileSelected: string,
    currentFileSelected: string,
    setProjectName: (projectName: string) => void;
    setProjectDescription: (projectDescription: string) => void;
    setPythonVersion: (pythonVersion: string) => void;
    setFastapiVersion: (fastapiLastVersion: string) => void;
    setIncludeOAuth2: (oauth2: boolean) => void;
    setIncludeDatabase: (oauth2: boolean) => void;
    setIncludeObservability: (observability: boolean) => void;
    setDockerizeApp: (oauth2: boolean) => void;
    setIncludeCICD: (oauth2: boolean) => void;
    setProjectType: (projectType: string) => void;
    setDependencies: (dependencies: Dependencie[]) => void;
    setFeatures: (features: Object) => void;
    setProjectFilesStructure: (projectFilesStructure: Object) => void;
    setPreviousFileSelected: (previousFileSelected: string) => void;
    setCurrentFileSelected: (currentFileSelected: string) => void;
}

const FastAPIProjectContext = createContext<FastAPIProjectContextProps | undefined>(undefined);

export const FastAPIProjectProvider = ({ children }: { children: ReactNode }) => {
    const [projectName, setProjectName] = useState<string>('my-fastapi-app');
    const [projectDescription, setProjectDescription] = useState<string>('FastAPI app built usign FastAPI Initializr');
    const [projectType, setProjectType] = useState<string>("pip");
    const [pythonVersion, setPythonVersion] = useState<string>("3.12");
    const [fastapiVersion, setFastapiVersion] = useState<string>("");
    const [includeOAuth2, setIncludeOAuth2] = useState<boolean>(false);
    const [includeDatabase, setIncludeDatabase] = useState<boolean>(false);
    const [includeObservability, setIncludeObservability] = useState<boolean>(false);
    const [dockerizeApp, setDockerizeApp] = useState<boolean>(false);
    const [includeCICD, setIncludeCICD] = useState<boolean>(false);
    const [dependencies, setDependencies] = useState<Dependencie[]>([
        {
            "name": "fastapi",
            "summary": "FastAPI framework, high performance, easy to learn, fast to code, ready for production",
            "version": "0.112.0"
        },
        {
            "name": "uvicorn",
            "summary": "The lightning-fast ASGI server",
            "version": "0.30.5"
        },
        {
            "name": "sqlmodel",
            "summary": "SQLModel, SQL databases in Python, designed for simplicity, compatibility, and robustness.",
            "version": "0.0.24"
        },
        {
            "name": "psycopg2-binary",
            "summary": "psycopg2 - Python-PostgreSQL Database Adapter",
            "version": "2.9.10"
        },
        {
            "name": "logfire",
            "summary": "The best Python observability tool!",
            "version": "3.23.0"
        },
        {
            "name": "pydantic-settings",
            "summary": "Settings management using Pydantic",
            "version": "2.10.1"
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
    const [previousFileSelected, setPreviousFileSelected] = useState<string>("app/main.py");
    const [currentFileSelected, setCurrentFileSelected] = useState<string>("app/main.py");


    // useEffect(() => {
    //     fetch("https://api.github.com/repositories/160919119/releases")
    //         .then((response) => response.json())
    //         .then((data) => { setFastapiVersion(data[0].tag_name) });
    // }, [])

    return (
        <FastAPIProjectContext.Provider
            value={{
                projectName,
                projectDescription,
                projectType,
                pythonVersion,
                fastapiVersion,
                includeOAuth2,
                includeDatabase,
                includeObservability,
                dockerizeApp,
                includeCICD,
                dependencies,
                features,
                projectFilesStructure,
                previousFileSelected,
                currentFileSelected,
                setProjectName,
                setProjectDescription,
                setProjectType,
                setPythonVersion,
                setFastapiVersion,
                setIncludeOAuth2,
                setIncludeDatabase,
                setIncludeObservability,
                setDockerizeApp,
                setIncludeCICD,
                setDependencies,
                setFeatures,
                setProjectFilesStructure,
                setPreviousFileSelected,
                setCurrentFileSelected,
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
