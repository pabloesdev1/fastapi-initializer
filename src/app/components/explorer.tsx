"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css"
import { useFastAPIProjectContext } from "../contexts/project";
import { pluralize } from "../utils/pluralize";
import { TreeView } from '@primer/react'

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import "../styles/atom-one-dark.css";
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

import { useEffect, useState } from "react";



export default function ExplorerComponent({ }: {}) {

    const { projectName, projectDescription, pythonVersion, dependencies, features } = useFastAPIProjectContext();
    const [currentFile, setCurrentFile] = useState("app/main.py");
    const [fileContent, setFileContent] = useState<string | null>(null);


    let projectTree = {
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
                            "content": "from pydantic import BaseModel\m\nclass Item(BaseModel): ..."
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
        "requirements.txt": {
            "name": "requirements.txt",
            "content": "fastapi==0.102.1\nuvicorn"
        }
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
                    <TreeView.Item id={value.name} key={value.name} defaultExpanded  onSelect={()=> {setCurrentFile(value.name)}}>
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
                <TreeView.Item id={value.name} key={value.name} onSelect={()=> {setCurrentFile(value.name)}}>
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

    useEffect(() => {
        const content = findFileContent(projectTree, currentFile);
        setFileContent(content);
    }, [currentFile]);
      
    return (
        <>
            <div className="row container mt-3">
                <div className="col-lg-3 col-md-3 col-sm-3">
                    <TreeView aria-label="Files">
                        {renderTree(projectTree)}

                    </TreeView>
                </div>
                <div className="col-lg-9 col-md-9 col-sm-9">
                    {/* <Highlight className='python' showLineNumbers>
                        {fileContent}
                    </Highlight> */}
                    <SyntaxHighlighter language="python"  showLineNumbers style={oneDark}>
                        {fileContent}
                    </SyntaxHighlighter>
                </div>
            </div>
        </>
    )

}
