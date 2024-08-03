"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css"
import { useFastAPIProjectContext } from "../contexts/project";
import { pluralize } from "../utils/pluralize";
import { TreeView } from '@primer/react'


export default function ExplorerComponent({ }: {}) {

    const { projectName, projectDescription, pythonVersion, dependencies, features } = useFastAPIProjectContext();

    return (
        <>
            <div className="row container mt-3">
                <div className="col-lg-3 col-md-3 col-sm-3">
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
                <div className="col-lg-9 col-md-9 col-sm-9">
                    Code
                </div>
            </div>
        </>
    )

}
