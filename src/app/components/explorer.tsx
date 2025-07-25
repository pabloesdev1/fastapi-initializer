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
import { RotatingLines } from "react-loader-spinner";

import { pluralize } from "../utils/pluralize";
import { FilesManager } from "../utils/files-manager";
import { useFastAPIProjectContext } from "../contexts/project";
import {} from '@primer/react'


function Loader() {
  return (
    <RotatingLines
      strokeColor="grey"
      strokeWidth="5"
      animationDuration="0.75"
      width="96"
      visible={true}
    />
  )
}


export default function ExplorerComponent({ }: {}) {

    const {
        projectName,
        projectDescription,
        projectType,
        pythonVersion,
        fastapiVersion,
        dockerizeApp,
        includeDatabase,
        includeObservability,
        dependencies,
        features,
        includeOAuth2,
        includeCICD,
        currentFileSelected,
        setCurrentFileSelected,
        projectFilesStructure,
        setProjectFilesStructure,
    } = useFastAPIProjectContext();
    // const [currentFile, setcurrentFile] = useState("app/main.py");  // manejsarlo con estado global para cambiarlo al habilitar o deshabilitar opciones
    const [fileContent, setFileContent] = useState<string | null>("");
    const [fileType, setFileType] = useState<string>("");
    const [projectComponents, setProjectComponent] = useState();
    const [isDataLoading, setIsDataLoading] = useState(false);

    const filesManager = new FilesManager();

    let projectTree: any = {
        "app": {
            "name": "app",
            "content": {
                ".github": {
                    "name": "app/.github",
                    "content": includeCICD ? {
                        "workflows": {
                            "name": "app/.github/workflows",
                            "content": {
                                "cicd.yaml": {
                                    "name": "app/.github/workflows/cicd.yaml",
                                    "content": "name: CICD Workflow\non: push\njobs:\n  build:\n  deploy:"
                                }
                            }
                        }
                    } : ""
                },
                "api": {
                    "name": "app/api",
                    "content": {
                        "__init__.py": {
                            "name": "app/api/__init__.py",
                            "content": "\n"
                        },
                        "routes": {
                            "name": "app/api/routes",
                            "content": {
                                "__init__.py": {
                                    "name": "app/api/routes/__init__.py",
                                    "content": "\n"
                                },
                                "auth_router.py": {
                                    "name": "app/api/routes/auth_router.py",
                                    "content": includeOAuth2 ? 'from fastapi import APIRouter\n\n\nauth_router = APIRouter(prefix="/auth", tags=["Auth"])' : ""
                                },
                                "items_router.py": {
                                    "name": "app/api/routes/items_router.py",
                                    "content": filesManager.createItemRouterFile(includeDatabase, includeOAuth2)
                                },
                                "router.py": {
                                    "name": "app/api/routes/router.py",
                                    "content": "from fastapi import APIRouter\nfrom .items_router import items_router\n\napi_router = APIRouter()\n\napi_router.include_router(router=items_router)\n"
                                },
                                "dependencies": {
                                    "name": "app/api/routes/dependencies",
                                    "content": {
                                        "__init__.py": {
                                            "name": "app/api/routes/dependencies/__init__.py",
                                            "content": "\n"
                                        },
                                        "auth.py": {
                                            "name": "app/api/routes/dependencies/auth.py",
                                            "content": includeOAuth2 ? filesManager.createAuthDependency() : ""
                                        },
                                        "db_session.py": {
                                            "name": "app/api/routes/dependencies/db_session.py",
                                            "content": includeDatabase ? filesManager.createSessionDependency(includeDatabase): ""
                                        },
                                    }
                                }
                            },
                        },
                    }
                },
                "models": {
                    "name": "app/models",
                    "content": {
                        "__init__.py": {
                            "name": "app/models/__init__.py",
                            "content": includeDatabase ? "from .item import Item\n": "\n"
                        },
                        "item.py": {
                            "name": "app/models/item.py",
                            "content": filesManager.createModelFile(includeDatabase)
                        }
                    }
                },
                "config": {
                    "name": "app/config",
                    "content": {
                        "__init__.py": {
                            "name": "app/models/__init__.py",
                            "content": "\n"
                        },
                        "db.py": {
                            "name": "app/config/db.py",
                            "content": filesManager.createDBConfig(includeDatabase)
                        },
                        "settings.py": {
                            "name": "app/config/settings.py",
                            "content": filesManager.createSettings(includeDatabase)
                        }
                    }
                },
                "main.py": {
                    "name": "app/main.py",
                    "content": filesManager.createMainFile(includeObservability, projectName, projectDescription, includeDatabase, includeOAuth2)
                },
                // "main.py": {
                //     "name": "app/main.py",
                //     "content": "from fastapi import FastAPI\n\napp = FastAPI(\n    title='My First App',\n    description='FastAPI app built usign FastAPI Initializr'\n)\n\n@app.get(\"/\")\ndef root():\n    return {\"\Hello\":\"World\"}"
                //     // "content": filesManager.createMainFile(includeObservability, projectName, projectDescription)
                // }
            },
        },
        ".env": {
            "name": ".env",
            "content": filesManager.createDotEnvFile(projectName, includeDatabase)
        },
        "Dockerfile": {
            "name": "Dockerfile",
            "content": dockerizeApp ? filesManager.createDockerfileFile(pythonVersion, projectType) : ""
        },
        "docker-compose.yaml": {
            "name": "docker-compose.yaml",
            "content": dockerizeApp ? filesManager.createDockerComposeFile(includeDatabase) : ""
        },
        "README.md": {
            "name": "README.md",
            "content": filesManager.createReadmeFile(projectType, projectName, projectDescription, pythonVersion, dockerizeApp)
        },
        "requirements.txt": {
            "name": "requirements.txt",
            "content": projectType == "pip" ? filesManager.createRequirementsFile(fastapiVersion, dependencies) : ""
        },
        "pyproject.toml": {
            "name": "pyproject.toml",
            "content": projectType == "poetry" || projectType == "uv" ? filesManager.createPyProjectFile(projectName, projectType, projectDescription, pythonVersion, fastapiVersion, dependencies) : ""
        },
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
                    <TreeView.Item id={value.name} key={value.name} defaultExpanded onSelect={() => { setCurrentFileSelected(value.name) }} className="treeDirectories">
                        {/* Se elimina el icono de directorio */}
                        {/* <TreeView.LeadingVisual> */}
                            {/* <TreeView.DirectoryIcon /> */}
                        {/* </TreeView.LeadingVisual> */}
                        <span style={{ fontSize: 12 }}>{key}</span>
                        <TreeView.SubTree>
                            {renderTree(value.content)}
                        </TreeView.SubTree>
                    </TreeView.Item>
                );
            }
            
            return value.content != "" ? (
                <TreeView.Item id={value.name} key={value.name} onSelect={() => { setCurrentFileSelected(value.name) }} className="treeItems">
                    <span style={{ fontSize: 12}}>{key}</span>
                </TreeView.Item>
            ): "";
            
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
        // siempre que cambia el current file se renderiza nuevamente
        // setIsDataLoading(true);
        setProjectFilesStructure(projectTree);
        const content = findFileContent(projectTree, currentFileSelected);
        setFileContent(content);
        setFileType(filesManager.getFileType(currentFileSelected));
        // setTimeout(() => {
        //     setIsDataLoading(false);
        // }, 500);
    }, [currentFileSelected]);


    return (
        <>
            
            <div className="row container">
                <div className="col-lg-3 col-md-3 col-sm-3 mt-3" style={{height:500, overflow:"auto"}}>
                    <TreeView aria-label="Files">
                        {renderTree(projectTree)}
                    </TreeView>
                </div>
                <div className="col-lg-9 col-md-9 col-sm-9" style={{height:500, overflow:"auto"}}>
                    <div className="row p-2" style={{ backgroundColor: "#212121", fontSize: 10 }}>
                        <div className="col-sm-10">{fileType ? fileType : ""}</div>
                        <div className="col-sm-2">
                            <CopyToClipboard text={fileContent ? fileContent : ""}>
                                <button style={{ backgroundColor: "transparent", "border": "none", "color": "white", }} type="button">Copy</button>
                            </CopyToClipboard>
                        </div>
                    </div>
                    {isDataLoading?
                    <Loader /> :
                    <SyntaxHighlighter language={fileType ? fileType : ""} showLineNumbers style={oneDark} customStyle={{ fontSize: '0.8rem', marginTop: 20, borderRadius: '1px', padding: '0px' }}>
                        {fileContent ? fileContent : ""}
                    </SyntaxHighlighter>
                    }

                    {/* <ReactMarkdown>{fileContent}</ReactMarkdown> */}

                </div>
            </div>
            
        </>
    )

}
