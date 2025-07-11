'use client';

import { useState, useEffect } from "react";
import { useFastAPIProjectContext } from "../../contexts/project";

export default function ProjectDataSection() {

    const {
        projectName,
        projectDescription,
        projectType,
        pythonVersion,
        // fastapiVersion,
        includeOAuth2,
        includeDatabase,
        includeObservability,
        dockerizeApp,
        includeCICD,
        dependencies,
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
        setCurrentFileSelected,
    } = useFastAPIProjectContext();
    const [fastapiLastVersion, setFastapiLastVersion] = useState<string[]>([]);
    const [fastapiLastestVersions, setFastapiLastestVersions] = useState<string[]>([]);

    const inputStyles = {
        "border": "none",
        "borderBottom": "1px solid white",
        "background": "transparent",
        "color": "white"
    }

    useEffect(() => {
        fetch("https://api.github.com/repositories/160919119/releases")
            .then((response) => response.json())
            .then((data) => {
                setFastapiLastVersion(data[0].tag_name);
                const lastestReleases: Array<Object> = data.slice(1, 5);
                const tagNames = lastestReleases.map((element: any) => element.tag_name);
                setFastapiLastestVersions(tagNames);
                const updatedDependencies = dependencies.map(dep =>
                    dep.name === "fastapi" ? { ...dep, version: data[0].tag_name } : dep
                );
                setDependencies(updatedDependencies);
            });
    }, []);

    return (
        <>
            {/* Project package section */}
            <div className="row mb-4">
                <label className="mb-2"><b>Project</b></label>
                <div className="col">
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="projectType" id="pip" value="pip" defaultChecked={projectType == "pip" && true}
                            onChange={e => { setProjectType(e.target.value); setCurrentFileSelected("app/main.py") }} />
                        <label className="form-check-label" htmlFor="pip"> PIP </label>
                    </div>
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="projectType" id="poetry" value="poetry" defaultChecked={projectType == "poetry" && true}
                            onChange={e => { setProjectType(e.target.value); setCurrentFileSelected("app/main.py") }} />
                        <label className="form-check-label" htmlFor="poetry"> Poetry </label>
                    </div>
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" disabled type="radio" name="projectType" id="uv" value="uv" defaultChecked={projectType == "uv" && true}
                            onChange={e => { setProjectType(e.target.value); setCurrentFileSelected("app/main.py") }} />
                        <label className="form-check-label" htmlFor="uv"> Uv </label>
                    </div>
                </div>
            </div>

            {/* Project Metadata Section */}
            <div className="row mb-5">
                <label className="mb-2"><b>Project Metadata</b></label>
                <div className="col">
                    <div className="form-group row">
                        <label htmlFor="project-name" className="col-sm-3 col-form-label">Name:</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control-plaintext" style={inputStyles} id="project-name"
                                value={projectName} placeholder="project-name"
                                onChange={e => { setProjectName(e.target.value); setCurrentFileSelected("app/main.py") }} />
                            <p id="errorProjectName" style={{ "fontSize": "12px", "display": "none" }} className="col-form-label">The project name can only contain ASCII letters, digits, and the characters ., -, and _.</p>
                        </div>
                    </div>
                    <div className="form-group row">
                        <label htmlFor="project-description" className="col-sm-3 col-form-label">Description:</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control-plaintext" style={inputStyles} id="project-description"
                                placeholder="project description"
                                value={projectDescription}
                                onChange={e => { setProjectDescription(e.target.value); setCurrentFileSelected("app/main.py") }} />
                        </div>
                    </div>
                    <div className="form-group row">
                        <label htmlFor="project-description" className="col-sm-3 col-form-label">Python Version:</label>
                        <div className="col-sm-9 mt-2">
                            <div className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="pythonVersion" id="python312" value="3.12" defaultChecked={pythonVersion == "3.12" && true}
                                    onChange={e => { setPythonVersion(e.target.value); setCurrentFileSelected("app/main.py") }} />
                                <label className="form-check-label" htmlFor="python312">3.12</label>
                            </div>
                            <div className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="pythonVersion" id="python311" value="3.11" defaultChecked={pythonVersion == "3.11" && true}
                                    onChange={e => { setPythonVersion(e.target.value); setCurrentFileSelected("app/main.py") }} />
                                <label className="form-check-label" htmlFor="python311">3.11</label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FastAPI Version Section */}
            <div className="row mb-5">
                <label className="mb-2"><b>FastAPI</b></label>
                <div className="col">
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="fastapiVersion"
                            value={fastapiLastVersion} defaultChecked
                            onChange={e => { setFastapiVersion(e.target.value); setCurrentFileSelected("app/main.py") }} />
                        <label className="form-check-label" htmlFor="inlineRadio2">{fastapiLastVersion} (latest)</label>
                    </div>
                    {
                        fastapiLastestVersions.map((version: string) =>
                            <div key={version} className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="fastapiVersion"
                                    value={version}
                                    onChange={e => { setFastapiVersion(e.target.value); setCurrentFileSelected("app/main.py") }} />
                                <label className="form-check-label" htmlFor="inlineRadio2">{version}</label>
                            </div>
                        )
                    }
                </div>
            </div>

            {/* Extra FastAPi features section */}
            <div className="row mb-5">
                <label className="mb-2"><b>Extra FastAPI features</b></label>
                <div className="col">
                    <div className="form-check form-switch row">
                        <div className="col-sm-12">
                            <input className="form-check-input" type="checkbox" id="oauth2" checked={includeOAuth2}
                                onChange={e => { setIncludeOAuth2(!includeOAuth2); setCurrentFileSelected("app/main.py") }} />
                            <label className="form-check-label" htmlFor="oauth2">OAuth2 Authentication</label>
                        </div>
                    </div>
                    <div className="form-check form-switch row mt-2">
                        <div className="col-sm-12">
                            <input className="form-check-input" type="checkbox" id="database" checked={includeDatabase}
                                onChange={e => { setIncludeDatabase(!includeDatabase); setCurrentFileSelected("app/main.py") }} />
                            <label className="form-check-label" htmlFor="database">Include DB</label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Project CICD settings section */}
            <div className="row mb-4">
                <label className="mb-2"><b>Other settings (Optional)</b></label>
                <div className="col">
                    <div className="form-check form-switch row">
                        <div className="col-sm-12">
                            <input className="form-check-input" type="checkbox" id="dockerizeApp" checked={dockerizeApp}
                                onChange={e => { setDockerizeApp(!dockerizeApp); setCurrentFileSelected("app/main.py") }} />
                            <label className="form-check-label" htmlFor="dockerizeApp">Dockerize app</label>
                        </div>
                    </div>
                    <div className="form-check form-switch row mt-2">
                        <div className="col-sm-12">
                            <input className="form-check-input" type="checkbox" id="database" checked={includeObservability}
                                onChange={e => { setIncludeObservability(!includeObservability); setCurrentFileSelected("app/main.py") }} />
                            <label className="form-check-label" htmlFor="database">Observability (Pydantic Logfire)</label>
                        </div>
                    </div>
                    <div className="form-check form-switch row mt-2">
                        <div className="col-sm-12">
                            <input className="form-check-input" type="checkbox" id="cicd" checked={includeCICD}
                                onChange={e => { setIncludeCICD(!includeCICD); setCurrentFileSelected("app/main.py") }} />
                            <label className="form-check-label" htmlFor="cicd">CICD Workflow (Github Actions)</label>
                        </div>
                    </div>
                </div>
            </div>
            {/* {dependencies.map((dependencie: any) =>
                <div key={dependencie.name} className="form-check form-check-inline">
                    {dependencie.name}: {dependencie.version}
                </div>
            )} */}

        </>
    )
}
