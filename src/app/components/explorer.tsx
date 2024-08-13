"use client";

import { useEffect, useState } from "react";
import SwaggerUI from "swagger-ui-react";
import { TreeView } from '@primer/react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { coy } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import "swagger-ui-react/swagger-ui.css"
import ReactMarkdown from "react-markdown";

import { pluralize } from "../utils/pluralize";
import { FilesManager } from "../utils/files-manager";
import { useFastAPIProjectContext } from "../contexts/project";



export default function ExplorerComponent({ }: {}) {

    const { projectName, projectDescription, projectType, pythonVersion, fastapiVersion, dockerizeApp, dependencies, features } = useFastAPIProjectContext();
    const [currentFile, setCurrentFile] = useState("app/main.py");
    const [fileContent, setFileContent] = useState<string | null>("");
    const [fileType, setFileType] = useState<string>("");
    const [projectComponents, setProjectComponent] = useState();


    let projectTree: any = {
        "app": {
            "name": "app",
            "content": {
                "schemas": {
                    "name": "app/schemas",
                    "content": {
                        "__init__.py": {
                            "name": "app/schemas/__init__.py",
                            "content": ""
                        },
                        "item.py": {
                            "name": "app/schemas/item.py",
                            "content": "from pydantic import BaseModel\n\n\nclass Item(BaseModel):\n    name: str\n    description: str\n"
                        }
                    }
                },
                "config.py": {
                    "name": "app/config.py",
                    "content": "# Your config here"
                },
                "main.py": {
                    "name": "app/main.py",
                    "content": "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/\")\ndef root():\n    return {\"\Hello\":\"World\"}"
                }
            }
        },
        // "requirements.txt": {
        //     "name": "requirements.txt",
        //     "content": ""
        // }
    }
    type TreeNode = {
        name: string;
        content: string | TreeNodeMap;
    };

    type TreeNodeMap = {
        [key: string]: TreeNode;
    };
    function renderTree(node: TreeNodeMap) {
        return Object.entries(node).map(([key, value]) => {
            if (typeof value.content === 'object') {
                return (
                    <TreeView.Item id={value.name} key={value.name} defaultExpanded onSelect={() => { setCurrentFile(value.name) }}>
                        <TreeView.LeadingVisual>
                            <TreeView.DirectoryIcon />
                        </TreeView.LeadingVisual>
                        <span style={{ fontSize: 12 }}>{key}</span>
                        <TreeView.SubTree>
                            {renderTree(value.content)}
                        </TreeView.SubTree>
                    </TreeView.Item>
                );
            }
            return (
                <TreeView.Item id={value.name} key={value.name} onSelect={() => { setCurrentFile(value.name) }}>
                    {/* <TreeView.LeadingVisual>
                  <TreeView.FileIcon />
                </TreeView.LeadingVisual> */}
                    <span style={{ fontSize: 12 }}>{key}</span>
                </TreeView.Item>
            );
        });
    }

    const findFileContent = (tree: TreeNodeMap, fileName: string): string | null => {
        for (const key in tree) {
            const node = tree[key];
            if (node.name === fileName) {
                return typeof node.content === 'string' ? node.content : null;
            }
            if (typeof node.content === 'object') {
                const content = findFileContent(node.content, fileName);
                if (content) return content;
            }
        }
        return null;
    };

    const filesManager = new FilesManager();

    useEffect(() => {
        const content = findFileContent(projectTree, currentFile);
        setFileContent(content);
        setFileType(filesManager.getFileType(currentFile));
    }, [currentFile]);

    if (projectType === "pip"){
        projectTree = {...projectTree, "requirements.txt": {
            "name": "requirements.txt",
            "content": filesManager.createRequirementsFile(fastapiVersion, dependencies)
        }}
    }
    else if(projectType=="poetry"){
        projectTree = {...projectTree, "pyproject.toml": {
            "name": "pyproject.toml",
            "content": filesManager.createPyProjectFile(projectName, projectDescription, pythonVersion, fastapiVersion, dependencies)
        }}
    }
    projectTree = {...projectTree, "README.md": {
        "name": "README.md",
        "content": filesManager.createReadmeFile(projectType, projectName, projectDescription, pythonVersion, dockerizeApp)
    }}

    return (
        <>
            <div className="row container">
                <div className="col-lg-3 col-md-3 col-sm-3 mt-3">
                    <TreeView aria-label="Files">
                        {renderTree(projectTree)}
                    </TreeView>
                </div>
                <div className="col-lg-9 col-md-9 col-sm-9">
                    <div className="row p-2" style={{backgroundColor: "#212121", fontSize: 10}}>
                        <div className="col-sm-10">{fileType?fileType:""}</div>
                        <div className="col-sm-2">
                            <CopyToClipboard text={fileContent?fileContent:""}>
                                <button style={{backgroundColor:"transparent", "border": "none", "color":"white", }} type="button">Copy</button>
                            </CopyToClipboard>
                        </div>
                    </div>

                    <SyntaxHighlighter language={fileType?fileType:""} showLineNumbers style={oneDark} customStyle={{ fontSize: '0.75rem', marginTop:15, borderRadius: '5px', padding: '0px' }}>
                        {fileContent?fileContent:""}
                    </SyntaxHighlighter>

                    {/* <ReactMarkdown>{fileContent}</ReactMarkdown> */}
                        
                </div>
            </div>
        </>
    )

}
