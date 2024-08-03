'use client';

import { useState } from "react";
import { useFastAPIProjectContext } from "../../contexts/project";

export default function ProjectDataSection() {

    const { projectName, projectDescription, dependencies, setProjectName, setProjectDescription, setDependencies } = useFastAPIProjectContext();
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
                        <input className="form-check-input" type="radio" name="projectType" id="pip" value="pip" defaultChecked />
                        <label className="form-check-label" htmlFor="pip"> PIP </label>
                    </div>
                    <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="projectType" id="poetry" value="poetry" />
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
                                onChange={e => {setProjectName(e.target.value)}} />
                            <p id="errorProjectName" style={{ "fontSize": "12px", "display": "none" }} className="col-form-label">The project name can only contain ASCII letters, digits, and the characters ., -, and _.</p>
                        </div>
                    </div>
                    <div className="form-group row">
                        <label htmlFor="project-description" className="col-sm-3 col-form-label">Description:</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control-plaintext" style={inputStyles} id="project-description"
                                placeholder="project description"
                                value={projectDescription}
                                onChange={e => { setProjectDescription(e.target.value)}} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
