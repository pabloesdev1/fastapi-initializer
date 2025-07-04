export class FilesManager {

    constructor() { }

    getFileType(filename: string) : string{
        const types: any = {
            "py": "python",
            "yaml": "yaml",
            "toml": "toml",
            "md": "markdown",
            "txt": "text",
            "env": "env"
        }
        const ext: string | undefined = filename.split(".").pop();
        if (ext){
            return types[ext];
        }
        return "python"
    }

    createDotEnvFile(projectName: string, includeDB: boolean){
        let content = "";
        content+="ENVIRONMENT=local\n"
        content+=`PROJECT_NAME=${projectName}\n`
        if (includeDB){
            content+='\n# Postgres\nPOSTGRES_SERVER=localhost\nPOSTGRES_PORT=5432\nPOSTGRES_DB=mydb\nPOSTGRES_USER=postgres\nPOSTGRES_PASSWORD=changethis'
        }
        return content
    }

    createSettingsFile(projectName: string, includeDB: boolean, includeObservability: boolean){
        let content = "";
        content+="ENVIRONMENT=local"
        content+=`PROJECT_NAME=${projectName}`
        if (includeDB){
            content+='# Postgres\nPOSTGRES_SERVER=localhost\nPOSTGRES_PORT=5432\nPOSTGRES_DB=mydb\nPOSTGRES_USER=postgres\nPOSTGRES_PASSWORD=changethis'
        }
        if (includeObservability){
            content+='# Logfire\LOGFIRE_TOKEN=changethis'
        }
        return content
    }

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

    createReadmeFile(
        projectType: string,
        projectName: string,
        projectDescription: string,
        pythonVersion: string,
        dockerizeApp: boolean,
    ) : string {
        let words = projectName.split('-');
        let projectTitle = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        let content = `## ${projectTitle}\n`;
        content += `${projectDescription}\n\n`;
        content += `### Requirements\n`;
        content+=`* Python ${pythonVersion}\n`;
        content += `${projectType=="poetry"? "* Poetry\n": ""}`
        content += `${dockerizeApp? "* Docker\n": ""}`
        // content += `${dockerizeApp? "* Docker Compose\n": ""}`
        content += `\n`
        content += `### Run\n\n`
        content += `${dockerizeApp? "Run with Docker\n": ""}`
        content += `${dockerizeApp? "```bash\n": ""}`
        content += `${dockerizeApp? "docker compose up\n": ""}`
        content += `${dockerizeApp? "```\n\n": ""}`
        content += `${dockerizeApp? "Run without Docker\n": ""}`
        content += `${projectType=="poetry"? "Enable virtual enviroment\n": "Create and enable virtual enviroment\n"}`
        content += "```bash\n"
        content += `${projectType=="poetry"? "poetry shell\n": ""}`
        content += `${projectType=="pip"? `python${pythonVersion} -m venv .venv\n`: ""}`
        content += `${projectType=="pip"? "source .venv/bin/activate    # Activate on Linux\n": ""}`
        content += `${projectType=="pip"? ".\\.venv\\Scripts\\activate     # Activate on Windows\n": ""}`
        content += "```\n\n"
        content += "Install dependencies\n"
        content += "```bash\n"
        content += `${projectType=="poetry"? "poetry install\n": ""}`
        content += `${projectType=="pip"? "pip install --upgrade pip\n": ""}`
        content += `${projectType=="pip"? "pip install -r requirementes.txt\n": ""}`
        content += "```\n"
        content += "Run FastAPI application\n"
        content += "```bash\n"
        content += "fastapi run src/main.py --port 8000\n"
        content += "```\n"
        content += `\n\n`
        return content;
    }

}