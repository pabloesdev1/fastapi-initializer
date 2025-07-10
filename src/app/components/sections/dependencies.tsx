"use client";

import { useFastAPIProjectContext } from "../../contexts/project";

const styles = {
    backgroundColor: '#2b4048',
    color: '#6bccc6',
    borderColor: "#2b4048"
}

export default function DependenciesSection() {

    const { projectName, projectDescription, dependencies } = useFastAPIProjectContext();

    return (
        <>
            {/* Dependencies section */}
            <div className="row" style={{marginBottom: 30}}>
                <label className="mb-3">Dependencies</label>
                <div className="col-sm-12">
                    <span className="d-inline-block" tabIndex={1} data-toggle="tooltip" title="Soon">
                        <button className="btn btn-outline-info" style={{...styles, "pointerEvents": "none"}} type="button" disabled>Manage Dependencies</button>
                    </span>
                </div>
            </div>
        </>
    )
}