export class FilesManager {

    constructor() { }

    createRequirementsFile(fastapiVersion: string, dependencies: Array<any>): string {
        let content = "";
        dependencies.forEach((dep) => {
            content += `${dep.name}==${dep.version}\n`
        })
        return content
    }

    createPyProjectFile(
        projectName: string,
        projectDescription: string,
        pythonVersion: string,
        fastapiVersion: string,
        dependencies: Array<any>): string {
        let content = "[tool.poetry]\n";
        content+=`name = "${projectName}"\n`
        content+=`version = "${'0.1.0'}"\n`
        content+=`description = "${projectDescription}"\n`
        content+=`authors = []\n`
        content+=`readme = "README.md"\n\n`
        content+=`[tool.poetry.dependencies]\n`
        content+=`python = "^${pythonVersion}"\n`
        dependencies.forEach((dep: any)=>{
            content+=`${dep["name"]} = "^${dep["version"]}"\n`
        })
        content+=`\n`
        content+=`[tool.poetry.group.dev.dependencies]\n\n`
        content+=`[build-system]\nrequires = ["poetry-core"]\nbuild-backend = "poetry.core.masonry.api"`;
        return content
    }

}