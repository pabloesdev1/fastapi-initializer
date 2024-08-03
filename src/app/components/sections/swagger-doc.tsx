// import { useFastAPIProjectContext } from "@/app/contexts/project";
// const { projectName, projectDescription, projectType, pythonVersion, dependencies, setProjectName, setProjectDescription, setPythonVersion, setProjectType, setDependencies, } = useFastAPIProjectContext();

import SwaggerUIComponent from "../swagger-ui";
import { TreeView } from '@primer/react'


export default function SwaggerDocSection() {


    return (
        <>
            {/* Dependencies section */}
            <div className="row mb-5">
                <label className="mb-3">Preview Swagger Documentation</label>
                <div className="col-sm-12">
                    {/* <div className="modal-content" id="swaggerUI" style={{ "backgroundColor": "white", "height": "350px", "overflow": "auto" }}>
                        <SwaggerUIComponent/>
                    </div> */}
                    <div>
                        <TreeView aria-label="Files changed">
                            <TreeView.Item id="app" defaultExpanded>
                                <TreeView.LeadingVisual>
                                    <TreeView.DirectoryIcon />
                                </TreeView.LeadingVisual>
                                app
                                <TreeView.SubTree>
                                    <TreeView.Item id="app/config.py" current>
                                        {/* <TreeView.LeadingVisual><FileIcon /></TreeView.LeadingVisual> */}
                                        config.py
                                    </TreeView.Item>
                                    <TreeView.Item id="app/main.py">
                                        {/* <TreeView.LeadingVisual><FileIcon /></TreeView.LeadingVisual> */}
                                        main.py
                                    </TreeView.Item>
                                </TreeView.SubTree>
                            </TreeView.Item>
                            <TreeView.Item id="package.json">
                                {/* <TreeView.LeadingVisual><FileIcon /></TreeView.LeadingVisual> */}
                                package.json
                            </TreeView.Item>
                        </TreeView>
                    </div>
                </div>
            </div>
        </>
    )
}