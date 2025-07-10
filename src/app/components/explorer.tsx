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
import {} from '@primer/react'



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
    } = useFastAPIProjectContext();
    const [currentFile, setCurrentFile] = useState("app/main.py");  // manejsarlo con estado global para cambiarlo al habilitar o deshabilitar opciones
    const [fileContent, setFileContent] = useState<string | null>("");
    const [fileType, setFileType] = useState<string>("");
    const [projectComponents, setProjectComponent] = useState();

    const filesManager = new FilesManager();

    let projectTree: any = {
        "app": {
            "name": "app",
            "content": {
                "api": {
                    "name": "app/api",
                    "content": {
                        "__init__.py": {
                            "name": "app/api/__init__.py",
                            "content": ""
                        },
                        "routes": {
                            "name": "app/api/routes",
                            "content": {
                                "__init__.py": {
                                    "name": "app/api/routes/__init__.py",
                                    "content": ""
                                },
                                "auth_router.py": {
                                    "name": "app/api/routes/auth_router.py",
                                    "content": ""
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
                                            "content": ""
                                        },
                                        "auth.py": {
                                            "name": "app/api/routes/dependencies/auth.py",
                                            "content": ""
                                        },
                                        "db_session.py": {
                                            "name": "app/api/routes/dependencies/db_session.py",
                                            "content": ""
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
                            "content": includeDatabase ? "from .item import Item\n": ""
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
                            "content": ""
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
                    "content": "from fastapi import FastAPI\n\napp = FastAPI(\n    title='My First App',\n    description='FastAPI app built usign FastAPI Initializr'\n)\n\n@app.get(\"/\")\ndef root():\n    return {\"\Hello\":\"World\"}"
                    // "content": filesManager.createMainFile(includeObservability, projectName, projectDescription)
                }
            },
        },
        ".env": {
            "name": ".env",
            "content": ""
        }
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
                    <TreeView.Item id={value.name} key={value.name} defaultExpanded onSelect={() => { setCurrentFile(value.name) }} className="treeDirectories">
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
            return (
                <TreeView.Item id={value.name} key={value.name} onSelect={() => { setCurrentFile(value.name) }} className="treeItems">
                    <span style={{ fontSize: 12}}>{key}</span>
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
        // siempre que cambia el current file se renderiza nuevamente
        const content = findFileContent(projectTree, currentFile);
        setFileContent(content);
        setFileType(filesManager.getFileType(currentFile));
    }, [currentFile]);

    if (projectType === "pip") {
        projectTree = {
            ...projectTree, "requirements.txt": {
                "name": "requirements.txt",
                "content": filesManager.createRequirementsFile(fastapiVersion, dependencies)
            }
        }
    }
    else if (projectType == "poetry") {
        projectTree = {
            ...projectTree, "pyproject.toml": {
                "name": "pyproject.toml",
                "content": filesManager.createPyProjectFile(projectName, projectDescription, pythonVersion, fastapiVersion, dependencies)
            }
        }
    }

    projectTree = {
        ...projectTree, "README.md": {
            "name": "README.md",
            "content": filesManager.createReadmeFile(projectType, projectName, projectDescription, pythonVersion, dockerizeApp)
        }
    }

    projectTree = {
        ...projectTree, ".env": {
            "name": ".env",
            "content": filesManager.createDotEnvFile(projectName, includeDatabase)
        }
    }

    projectTree = {
        ...projectTree,
        "app": {
            ...projectTree.app,
            "content": {
                ...projectTree.app.content,
                "main.py": {
                    "name": "app/main.py",
                    "content": filesManager.createMainFile(includeObservability, projectName, projectDescription, includeDatabase, includeOAuth2)
                },
                
            }
        }
    };


    projectTree = {
        ...projectTree,
        "app": {
            ...projectTree.app,
            "content": {
                ...projectTree.app.content,
                "models": {
                    "name": "app/models",
                    "content": {
                        "__init__.py": {
                            "name": "app/models/__init__.py",
                            "content": includeDatabase ? "from .item import Item\n": ""
                        },
                        "item.py": {
                            "name": "app/models/item.py",
                            "content": filesManager.createModelFile(includeDatabase)
                        },
                    }
                },
                "api": {
                    ...projectTree.app.content.api,
                    "content": {
                        ...projectTree.app.content.api.content,
                        "routes": {
                            ...projectTree.app.content.api.content.routes,
                            "content": {
                                ...projectTree.app.content.api.content.routes.content,
                                "dependencies": {
                                    ...projectTree.app.content.api.content.routes.content.dependencies,
                                    "content": {
                                        ...projectTree.app.content.api.content.routes.content.dependencies.content,
                                        "db_session.py": {
                                            "name": "app/api/routes/dependencies/db_session.py",
                                            "content": filesManager.createSessionDependency(includeDatabase)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    };


    projectTree = {
        ...projectTree,
        "app": {
            ...projectTree.app,
            "content": {
                ...projectTree.app.content,
                "api": {
                    ...projectTree.app.content.api,
                    "content": {
                        ...projectTree.app.content.api.content,
                        "routes": {
                            ...projectTree.app.content.api.content.routes,
                            "content": {
                                ...projectTree.app.content.api.content.routes.content,
                                "dependencies": {
                                    ...projectTree.app.content.api.content.routes.content.dependencies,
                                    "content": {
                                        ...projectTree.app.content.api.content.routes.content.dependencies.content,
                                        "auth.py": {
                                            "name": "app/api/routes/dependencies/auth.py",
                                            "content": filesManager.createAuthDependency()
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }


    }


    return (
        <>
            <div className="row container">
                <div className="col-lg-3 col-md-3 col-sm-3 mt-3" style={{height:450, overflow:"auto"}}>
                    <TreeView aria-label="Files">
                        {renderTree(projectTree)}
                    </TreeView>
                </div>
                <div className="col-lg-9 col-md-9 col-sm-9" style={{height:450, overflow:"auto"}}>
                    <div className="row p-2" style={{ backgroundColor: "#212121", fontSize: 10 }}>
                        <div className="col-sm-10">{fileType ? fileType : ""}</div>
                        <div className="col-sm-2">
                            <CopyToClipboard text={fileContent ? fileContent : ""}>
                                <button style={{ backgroundColor: "transparent", "border": "none", "color": "white", }} type="button">Copy</button>
                            </CopyToClipboard>
                        </div>
                    </div>

                    <SyntaxHighlighter language={fileType ? fileType : ""} showLineNumbers style={oneDark} customStyle={{ fontSize: '0.75rem', marginTop: 15, borderRadius: '5px', padding: '0px' }}>
                        {fileContent ? fileContent : ""}
                    </SyntaxHighlighter>

                    {/* <ReactMarkdown>{fileContent}</ReactMarkdown> */}

                </div>
            </div>
        </>
    )

}
