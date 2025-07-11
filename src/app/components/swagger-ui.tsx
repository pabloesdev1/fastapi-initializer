"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css"
import { useFastAPIProjectContext } from "../contexts/project";
import { pluralize } from "../utils/pluralize";


export default function SwaggerUIComponent({ }: {}) {

    const { projectName, projectDescription, pythonVersion, dependencies, features, includeOAuth2 } = useFastAPIProjectContext();
    let words = projectName.split('-');
    let projectTitle = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    let featuresDoc: Array<any> = [];

    const moduleName = "Item";
    let pluralModuleName = pluralize(moduleName);
    let capitalizePluralModuleName = pluralModuleName.charAt(0).toUpperCase() + pluralModuleName.slice(1);
    console.log(capitalizePluralModuleName);
    let baseRoute = '/api/v1' + `/${pluralModuleName.toLowerCase()}/`;
    let getFunctionName = `get_${pluralModuleName.toLowerCase()}`;
    let getOperationId = getFunctionName + "_" + baseRoute.replaceAll("/", "_").slice(1) + "_" + "get"; // func name + path + __method
    let postFunctionName = `add_${pluralModuleName.toLowerCase()}`;
    let postOperationId = postFunctionName + "_" + baseRoute.replaceAll("/", "_").slice(1) + "_" + "post"; // func name + path + __method
    let moduleTags = moduleName.charAt(0).toUpperCase() + moduleName.slice(1);
    let schemaName = moduleName;
    let schemaCreateInName = moduleName + "CreateIn";
    let schemaCreateOutName = moduleName + "CreateOut";

    let genericModule = {
        moduleName: {
            baseRoute: {
                "get": {
                    "security": includeOAuth2 ? [
                         { 
                            "BearerAuth": []
                        }
                    ] : null,
                    "tags": [capitalizePluralModuleName],
                    "summary": `Get ${capitalizePluralModuleName}`, // function name
                    "operationId": getOperationId,
                    "responses": {
                        "200": {
                            "description": "Successful Response",
                            "content": {
                                "application/json": {
                                    "schema": {
                                        "items": {
                                            "$ref": `#/components/schemas/${schemaName}`
                                        },
                                        "type": "array",
                                        "title": `Response Lists ${capitalizePluralModuleName} Get`
                                    }
                                }
                            }
                        }
                    }
                },
                "post": {
                    "security": includeOAuth2 ? [
                         { 
                            "BearerAuth": []
                        }
                    ] : null,
                    "tags": [capitalizePluralModuleName],
                    "summary": `Add ${capitalizePluralModuleName}`, // function name
                    "operationId": postOperationId,
                    "requestBody": {
                        "content": {
                            "application/json": {
                                "schema": {
                                    "$ref": `#/components/schemas/${schemaCreateInName}`
                                }
                            }
                        },
                        "required": true
                    },
                    "responses": {
                        "201": {
                            "description": "Successful Response",
                            "content": {
                                "application/json": {
                                    "schema": {
                                        "items": {
                                            "$ref": `#/components/schemas/${schemaCreateOutName}`
                                        },
                                    }
                                }
                            }
                        },
                        "422": {  // Only if exists pydantic models in body
                            "description": "Validation Error",
                            "content": {
                                "application/json": {
                                    "schema": {
                                        "$ref": "#/components/schemas/HTTPValidationError"
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        schemas: {
            schemaName: {
                "properties": {
                    "id": {
                        "type": "integer",
                        "title": "Id",
                    },
                    "name": {
                        "type": "string",
                        "title": "Name",
                    },
                    "price": {
                        "type": "number",
                        // "format": "float",
                        "title": "Price",
                    },
                    "stock": {
                        "type": "integer",
                        "title": "Stock",
                    },
                    "available": {
                        "type": "boolean",
                        "title": "Available",
                    }
                },
                "type": "object",
                "required": ["id", "name", "description"],
                "title": schemaName
            },
            schemaCreateInName: {
                "properties": {
                    "name": { "type": "string", "title": "Name" },
                    "price": { "type": "number", "title": "Price" },
                    "stock": { "type": "integer", "title": "Stock" },
                    "available": { "type": "boolean", "title": "Available" },
                },
                "type": "object",
                "required": ["name", "price", "stock", "available"],
                "title": schemaCreateInName
            },
            schemaCreateOutName: {
                "properties": {
                    "id": { "type": "integer", "title": "Id" },
                    "name": { "type": "string", "title": "Name" },
                    "price": { "type": "number", "title": "Price" },
                    "stock": { "type": "integer", "title": "Stock" },
                    "available": { "type": "boolean", "title": "Available" },
                },
                "type": "object",
                "required": ["name", "price", "stock", "available"],
                "title": schemaCreateOutName
            }
        }
    }
    //     featuresDoc[0].tags = ""
    // }
    let specification: any = {
        "openapi": "3.1.0",
        "info": {
            "title": projectTitle,
            "description": projectDescription,
            "version": "0.1.0"
        },
        "paths": {
            // "/": {
            //     "get": {
            //         "summary": "Root",
            //         "operationId": "root__get",
            //         "responses": {
            //             "200": {
            //                 "description": "Successful Response",
            //                 "content": {
            //                     "application/json": {
            //                         "schema": {}
            //                     }
            //                 }
            //             }
            //         }
            //     }
            // }
        },
        "security": includeOAuth2 ? [
                         { 
                            "BearerAuth": []
                        }
                    ] : null,

        "components": {
            "securitySchemes": includeOAuth2 ? {
                    "BearerAuth": {
                    "type": "http",
                    "scheme": "bearer",
                    "bearerFormat": "JWT"
                    }
                } : null,
            "schemas": {
                
                "HTTPValidationError": { // Only if exists pydantic models in body
                    "properties": {
                        "detail": {
                            "items": {
                                "$ref": "#/components/schemas/ValidationError"
                            },
                            "type": "array",
                            "title": "Detail"
                        }
                    },
                    "type": "object",
                    "title": "HTTPValidationError"
                },
                "ValidationError": {
                    "properties": {
                        "loc": {
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "integer"
                                    }
                                ]
                            },
                            "type": "array",
                            "title": "Location"
                        },
                        "msg": {
                            "type": "string",
                            "title": "Message"
                        },
                        "type": {
                            "type": "string",
                            "title": "Error Type"
                        }
                    },
                    "type": "object",
                    "required": [
                        "loc",
                        "msg",
                        "type"
                    ],
                    "title": "ValidationError"
                }
            }
        }
    }

    specification.paths[baseRoute] = genericModule.moduleName.baseRoute;
    specification.components.schemas[schemaName] = genericModule.schemas.schemaName;
    specification.components.schemas[schemaCreateInName] = genericModule.schemas.schemaCreateInName;
    specification.components.schemas[schemaCreateOutName] = genericModule.schemas.schemaCreateOutName;


    return (
        <> 
            <div style={{height:500, overflow:"auto"}}>

            <SwaggerUI
                // url="https://petstore.swagger.io/v2/swagger.json"
                spec={specification}
                />
                </div>
        </>
    )

}
