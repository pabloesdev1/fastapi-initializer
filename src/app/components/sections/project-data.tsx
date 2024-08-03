'use client';

import { useState } from "react";
import { useFastAPIProjectContext } from "../../contexts/project";

export default function ProjectDataSection() {

    const { projectName, projectDescription, projectType, pythonVersion, dependencies, setProjectName, setProjectDescription, setPythonVersion, setProjectType, setDependencies,  } = useFastAPIProjectContext();
    // const [projectName, updateProjectName] = useState('my-fastapi-app');
    // const [projectDescripcion, updateProjectDescripcion] = useState('FastAPI app built usign FastAPI Initializr');

    const inputStyles = {
        "border": "none",
        "borderBottom": "1px solid white",
        "background": "transparent",
        "color": "white"
    }

    return (
        <>
            {/* Project package section */}
            <div className="row mb-4">
                <label className="mb-2"><b>Project</b></label>
                <div className="col">
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="projectType" id="pip" value="pip" defaultChecked={projectType=="pip"&&true}
                            onChange={e => { setProjectType(e.target.value) }}/>
                        <label className="form-check-label" htmlFor="pip"> PIP </label>
                    </div>
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="projectType" id="poetry" value="poetry" defaultChecked={projectType=="poetry"&&true}
                            onChange={e => { setProjectType(e.target.value) }}/>
                        <label className="form-check-label" htmlFor="poetry"> Poetry </label>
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
                                onChange={e => { setProjectName(e.target.value) }} />
                            <p id="errorProjectName" style={{ "fontSize": "12px", "display": "none" }} className="col-form-label">The project name can only contain ASCII letters, digits, and the characters ., -, and _.</p>
                        </div>
                    </div>
                    <div className="form-group row">
                        <label htmlFor="project-description" className="col-sm-3 col-form-label">Description:</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control-plaintext" style={inputStyles} id="project-description"
                                placeholder="project description"
                                value={projectDescription}
                                onChange={e => { setProjectDescription(e.target.value) }} />
                        </div>
                    </div>
                    <div className="form-group row">
                        <label htmlFor="project-description" className="col-sm-3 col-form-label">Python Version:</label>
                        <div className="col-sm-9 mt-2">
                            <div className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="pythonVersion" id="python312" value="3.12" defaultChecked={pythonVersion=="3.12"&&true}
                                    onChange={e => { setPythonVersion(e.target.value) }}/>
                                <label className="form-check-label" htmlFor="python312">3.12</label>
                            </div>
                            <div className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="pythonVersion" id="python311" value="3.11" defaultChecked={pythonVersion=="3.11"&&true}
                                    onChange={e => { setPythonVersion(e.target.value) }}/>
                                <label className="form-check-label" htmlFor="python311">3.11</label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
