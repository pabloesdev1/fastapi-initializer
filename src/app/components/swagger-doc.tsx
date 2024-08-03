"use client";

import { useFastAPIProjectContext } from "../contexts/project";

export default function SwaggerDocSection() {

    const { projectName, projectDescription, dependencies } = useFastAPIProjectContext();

    return (
        <>
            {/* Dependencies section */}
            <div className="row mb-5">
                <label className="mb-3">Preview Swagger Documentation</label>
                <div className="col-sm-12">
                    <span className="d-inline-block" tabIndex={1} data-toggle="tooltip" title="Soon">
                        <button className="btn btn-outline-info" style={{"pointerEvents": "none"}} type="button" disabled>Manage Dependencies</button>
                    </span>
                </div>
            </div>
        </>
    )
}