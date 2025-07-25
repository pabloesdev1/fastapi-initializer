export class FilesManager {

    constructor() { }

    getFileType(filename: string): string {
        const types: any = {
            "py": "python",
            "yaml": "yaml",
            "toml": "toml",
            "md": "markdown",
            "txt": "text",
            "env": "env"
        }
        const ext: string | undefined = filename.split(".").pop();
        if (ext) {
            return types[ext];
        }
        return "python"
    }

    createDotEnvFile(projectName: string, includeDB: boolean) {
        let content = "";
        content += "ENVIRONMENT=local\n"
        content += `PROJECT_NAME=${projectName}\n`
        if (includeDB) {
            content += '\n# Postgres\nPOSTGRES_SERVER=localhost\nPOSTGRES_PORT=5432\nPOSTGRES_DB=mydb\nPOSTGRES_USER=postgres\nPOSTGRES_PASSWORD=changethis'
        }
        return content
    }

    createSettingsFile(projectName: string, includeDB: boolean, includeObservability: boolean) {
        let content = "";
        content += "ENVIRONMENT=local"
        content += `PROJECT_NAME=${projectName}`
        if (includeDB) {
            content += '# Postgres\nPOSTGRES_SERVER=localhost\nPOSTGRES_PORT=5432\nPOSTGRES_DB=mydb\nPOSTGRES_USER=postgres\nPOSTGRES_PASSWORD=changethis'
        }
        if (includeObservability) {
            content += '# Logfire\LOGFIRE_TOKEN=changethis'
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
        projectType: string,
        projectDescription: string,
        pythonVersion: string,
        fastapiVersion: string,
        dependencies: Array<any>): string {
        let content = "[tool.poetry]\n";
        content += `name = "${projectName}"\n`
        content += `version = "${'0.1.0'}"\n`
        content += `description = "${projectDescription}"\n`
        content += `authors = []\n`
        content += `readme = "README.md"\n\n`
        content += `[tool.poetry.dependencies]\n`
        content += `python = "^${pythonVersion}"\n`
        dependencies.forEach((dep: any) => {
            content += `${dep["name"]} = "^${dep["version"]}"\n`
        })
        content += `\n`
        content += `[tool.poetry.group.dev.dependencies]\n\n`
        content += `[build-system]\nrequires = ["poetry-core"]\nbuild-backend = "poetry.core.masonry.api"`;
        return content
    }

    createReadmeFile(
        projectType: string,
        projectName: string,
        projectDescription: string,
        pythonVersion: string,
        dockerizeApp: boolean,
    ): string {
        let words = projectName.split('-');
        let projectTitle = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        let content = `## ${projectTitle}\n`;
        content += `${projectDescription}\n\n`;
        content += `### Requirements\n`;
        content += `* Python ${pythonVersion}\n`;
        content += `${projectType == "poetry" ? "* Poetry\n" : ""}`
        content += `${dockerizeApp ? "* Docker\n" : ""}`
        // content += `${dockerizeApp? "* Docker Compose\n": ""}`
        content += `\n`
        content += `### Run\n\n`
        content += `${dockerizeApp ? "Run with Docker\n" : ""}`
        content += `${dockerizeApp ? "```bash\n" : ""}`
        content += `${dockerizeApp ? "docker compose up\n" : ""}`
        content += `${dockerizeApp ? "```\n\n" : ""}`
        content += `${dockerizeApp ? "Run without Docker\n" : ""}`
        content += `${projectType == "poetry" ? "Enable virtual enviroment\n" : "Create and enable virtual enviroment\n"}`
        content += "```bash\n"
        content += `${projectType == "poetry" ? "poetry shell\n" : ""}`
        content += `${projectType == "pip" ? `python${pythonVersion} -m venv .venv\n` : ""}`
        content += `${projectType == "pip" ? "source .venv/bin/activate    # Activate on Linux\n" : ""}`
        content += `${projectType == "pip" ? ".\\.venv\\Scripts\\activate     # Activate on Windows\n" : ""}`
        content += "```\n\n"
        content += "Install dependencies\n"
        content += "```bash\n"
        content += `${projectType == "poetry" ? "poetry install\n" : ""}`
        content += `${projectType == "pip" ? "pip install --upgrade pip\n" : ""}`
        content += `${projectType == "pip" ? "pip install -r requirements.txt\n" : ""}`
        content += "```\n"
        content += "Run FastAPI application\n"
        content += "```bash\n"
        content += "uvicorn app.main:app --port 8000 --reload\n"
        content += "```\n"
        content += `\n\n`
        return content;
    }

    createModelFile(includeDatabase: boolean) {
        let content: string = ``;
        if (includeDatabase) {
            content += `from sqlmodel import SQLModel, Field\n\n\n`;
            content += `class ItemBase(SQLModel):\n`;
            content += `    name: str = Field()\n`;
            content += `    price: bool = Field()\n`;
            content += `    stock: int = Field()\n`;
            content += `    available: bool = Field()\n\n\n`;
            content += `class ItemCreateIn(ItemBase): ...\n\n\n`;
            content += `class ItemCreateOut(SQLModel):\n`;
            content += `    id: int = Field()\n\n\n`;
            content += `class ItemUpdateIn(ItemBase): ...\n\n\n`;
            content += `class Item(ItemBase):\n`;
            content += `    id: int = Field()\n\n\n`;
            content += `class Items(ItemBase):\n`;
            content += `    data: list[Item] = Field()\n\n\n`;
            content += `class Item(ItemBase, table=True):\n`;
            content += `    id: int = Field(default=None, primary_key=True)\n\n`;
        } else {
            content += `from pydantic import BaseModel, Field\n\n`;
            content += `class ItemBase(BaseModel):\n`;
            content += `    name: str = Field()\n`;
            content += `    price: bool = Field()\n`;
            content += `    stock: int = Field()\n`;
            content += `    available: bool = Field()\n\n\n`;
            content += `class ItemCreateIn(ItemBase): ...\n\n\n`;
            content += `class ItemCreateOut(BaseModel):\n`;
            content += `    id: int = Field()\n\n\n`;
            content += `class ItemUpdateIn(ItemBase): ...\n\n\n`;
            content += `class Item(ItemBase):\n`;
            content += `    id: int = Field()\n\n\n`;
            content += `class Items(ItemBase):\n`;
            content += `    data: list[Item] = Field()\n\n`;
        }
        return content
    }

    createAuthDependency() {
        return `from fastapi.security import OAuth2PasswordBearer
from typing import Annotated
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from app.config.settings import SECRET_KEY

oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"access-token"
)

TokenDep = Annotated[str, Depends(oauth2)]

def get_current_user(token: TokenDep):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return {"user_id": user_id}
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

        `
    }

    createDBConfig(includeDatabase: boolean) {
        let content = ``;
        if (includeDatabase) {
            content += `from sqlmodel import create_engine
from app.config.settings import settings

engine = create_engine(str(settings.SQLALCHEMY_DATABASE_URI))
`
        }
        return content;
    }

    createSettings(includeDatabase: boolean) {
        let content = ``;
        content += `from pydantic import PostgresDsn\n`;
        content += includeDatabase ? `from pydantic_core import MultiHostUrl\n` : "";
        content += `from pydantic_settings import BaseSettings, SettingsConfigDict\n\n\n`;
        content += `class Settings(BaseSettings):\n`;
        content += `    model_config = SettingsConfigDict(\n`;
        content += `        env_file=".env",\n`;
        content += `        env_ignore_empty=True,\n`;
        content += `        extra="ignore",\n`;
        content += `    )\n`;
        content += `    API_V1_STR: str = '/api/v1'\n`;

        if (includeDatabase) {
            content += `
    POSTGRES_SERVER: str
    POSTGRES_PORT: int = 5432
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str = ""
    POSTGRES_DB: str = ""

    @property
    def SQLALCHEMY_DATABASE_URI(self) -> PostgresDsn:
        return MultiHostUrl.build(
            scheme="postgresql+psycopg",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_SERVER,
            port=self.POSTGRES_PORT,
            path=self.POSTGRES_DB,
        )
        `
        }
        content += `\n\nsettings = Settings()\n`;
        return content;
    }


    createSessionDependency(includeDatabase: boolean) {
        let content: string = ``;
        if (includeDatabase) {
            content += `from typing import Annotated, Generator
from fastapi import Depends
from sqlmodel import Session
from config.db import engine

def get_db() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session

SessionDep = Annotated[Session, Depends(get_db)]
`
        }
        return content;
    }

    createRouterFile(){

    }

    createMainFile(includeObservability: boolean, projectName: string, projectDescription: string, includeDatabase: boolean, includeOAuth2: boolean){
        let token = "";
        let content: string = "";
        if (includeObservability){
            content += `import logfire\n`;
        }
        // content += "from dotenv import load_dotenv\nload_dotenv()\n";
        content += "from fastapi import FastAPI\n";
        content += "from app.config.settings import settings\n";
        if (includeOAuth2){
            token = "";
        }
        content += "from app.api.routes.router import api_router\n\n";
        // let content = ``;
        if (includeDatabase){
            content += `from sqlmodel import SQLModel\nfrom app.config.db import engine\nfrom app import models\n\nSQLModel.metadata.create_all(engine)\n\n`;
        }


        // if (includeDatabase){  # para router
        //     content += `from app.models.item import Item, ItemCreateIn, ItemCreateOut\n\n`;
        //     content += `from app.api.router.dependencies.db_session import SessionDep\n`;
        //     content += `from app.config.db import engine\n\n`
        // }else{
        //     content += `from app.models.item import Item, ItemCreateIn, ItemCreateOut\n\n`;
        // }
        // if (includeOAuth2){
        //     content += `from app.api.router.dependencies.auth import get_current_user\n\n`;
        // }
        content += `app = FastAPI(\n    title='${projectName}',\n    description='${projectDescription}'\n)\n\n`;
        content += `app.include_router(router=api_router, prefix=settings.API_V1_STR)\n\n`;

        if (includeObservability){
            content += `logfire.configure()\n`;
            content += `logfire.instrument_fastapi(app)\n\n`;
        }
        // if (includeDatabase){
        //     content += `@app.get('/items/')\n`;
        //     content += `def get_items(db: Session = SessionDep${includeOAuth2?'user=Depends(get_current_user)':''}) -> list[Item]:\n`;
        //     content += `    items = db.query(Item).all()\n`;
        //     content += `    return [item.model_dump() for item in items]\n`;
        //     content += `\n`;
        //     content += `@app.post('/items/')\n`;
        //     content += `def add_item(item: ItemCreateIn, db: Session = SessionDep${includeOAuth2?', user=Depends(get_current_user)':''}): ItemCreateOut\n`;
        //     content += `    db_item = Item(**item.dict())\n`;
        //     content += `    db.add(db_item)\n`;
        //     content += `    db.commit()\n`; 
        //     content += `    db.refresh(db_item)\n`; 
        //     content += `    return ItemCreateOut(id=db_item.id)\n`;
        //     content += ``;
        // } else{
        //     content += `@app.get('/items/')\n`;
        //     content += `def get_items(${includeOAuth2?'user=Depends(get_current_user)':''}) -> list[Item]:\n`;
        //     content += `    return Item(name='item 1', price=10, stock=20, available=True)\n`;
        //     content += `\n`;
        //     content += `@app.post('/items/')\n`;
        //     content += `def add_item(item: ItemCreateIn${includeOAuth2?', user=Depends(get_current_user)':''}): ItemCreateOut\n`;
        //     content += `    return ItemCreateOut(id=1)\n`;
        //     content += ``;
        // }

        return content
    }


    createItemRouterFile(includeDatabase: boolean, includeOAuth2: boolean){
        let token = "";
        if (includeOAuth2){
            token = "";
        }
        let content = `from fastapi import APIRouter\n`;
        if (includeDatabase){
            content += `from app.models.item import Item, ItemCreateIn, ItemCreateOut\n`;
            content += `from app.api.routes.dependencies.db_session import SessionDep\n`;
            // content += `from app.config.db import engine\n\n`
        }else{
            content += `from app.models.item import Item, ItemCreateIn, ItemCreateOut\n`;
        }
        if (includeOAuth2){
            content += `from app.api.routes.dependencies.auth import get_current_user\n`;
        }
        // content += `\nitems_router = APIRouter(\n    prefix='/items',\n    tags=['Items']\n)\n\n`;
        content += `\n\nitems_router = APIRouter(prefix='/items', tags=['Items'])\n\n\n`;
        if (includeDatabase){
            content += `@items_router.get('/')\n`;
            content += `def get_items(`
            content += `\n    db: Session = SessionDep,`
            content += includeOAuth2?`\n    user = Depends(get_current_user),`:''
            content += `\n) -> list[Item]:\n`;
            content += `    items = db.query(Item).all()\n`;
            content += `    return [item.model_dump() for item in items]\n`;
            content += `\n`;
            content += `@items_router.post('/')\n`;
            content += `def add_item(`
            content += `\n    item: ItemCreateIn,`
            content += `\n    db: Session = SessionDep,`
            content += includeOAuth2?`\n    user = Depends(get_current_user),`:''
            content += `\n) -> ItemCreateOut:\n`;
            content += `    db_item = Item(**item.dict())\n`;
            content += `    db.add(db_item)\n`;
            content += `    db.commit()\n`; 
            content += `    db.refresh(db_item)\n`; 
            content += `    return ItemCreateOut(id=db_item.id)\n`;
            content += ``;
        } else{
            content += `@items_router.get('/')\n`;
            content += `def get_items(${includeOAuth2?'user=Depends(get_current_user)':''}) -> list[Item]:\n`;
            content += `    return Item(name='item 1', price=10, stock=20, available=True)\n`;
            content += `\n`;
            content += `@items_router.post('/')\n`;
            content += `def add_item(item: ItemCreateIn${includeOAuth2?', user=Depends(get_current_user)':''}) -> ItemCreateOut:\n`;
            content += `    return ItemCreateOut(id=1)\n`;
            content += ``;
        }

        return content
    }


    createDockerfileFile(pythonVersion: string, projectType: string){
        let content: string = ''
        content += `FROM python:${pythonVersion}-alpine\n\n`
        content += `WORKDIR /app\n\n`
        // content += `ENV PIP_DISABLE_PIP_VERSION_CHECK=1\n\n`
        content += projectType == "poetry" ? `ENV POETRY_VERSION=2.1.3\n` : ""
        content += projectType == "poetry" ? `ENV POETRY_VENV=/opt/poetry-venv\n\n` : ""
        content += projectType == "poetry" ? `ENV PATH="$POETRY_VENV/bin:$PATH"\n\n` : ""
        content += projectType == "poetry" ? `RUN python3 -m venv $POETRY_VENV && \ \n` : ""
        content += projectType == "poetry" ? `  $POETRY_VENV/bin/pip install -U pip setuptools && \ \n` : ""
        content += projectType == "poetry" ? `  $POETRY_VENV/bin/pip install poetry==$POETRY_VERSION && \ \n` : ""
        content += projectType == "poetry" ? `  poetry config virtualenvs.create false \n\n` : ""

        // content += `RUN adduser -D appuser && chown -R appuser /app\n\n`
        // content += `USER appuser\n\n`

        // Instalacion de dependencias con pip
        content += projectType == "pip"? `COPY requirements.txt .\n\n` : "";
        content += projectType == "pip"? "RUN pip install --no-cache-dir -r requirements.txt\n\n" : "";

        // Instalacion de dependencias con poetry
        content += projectType == "poetry" ? `COPY pyproject.toml poetry.lock* .\n\n` : ""
        content += projectType == "poetry" ? `RUN poetry install\n\n` : ""
        
        content += `COPY . .\n\n`;
        content += "EXPOSE 8000\n\n";
        content += `CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]`
        return content;
    }

    createDockerComposeFile(includeDatabase: boolean){
        let content: string = ''
        content += `services:\n\n`
        content += includeDatabase? `  db: \n`: ""
        content += includeDatabase? `    image: postgres:17.4-alpine\n`: ""
        content += includeDatabase? `    container_name: app-postgres-service\n`: ""
        content += includeDatabase? `    hostname: db\n`: ""
        content += includeDatabase? `    restart: unless-stopped\n`: ""
        content += includeDatabase? `    ports:\n`: ""
        content += includeDatabase? `      - '5432:5432'\n`: ""
        content += includeDatabase? `    environment:\n`: ""
        content += includeDatabase? "      - POSTGRES_USER=${POSTGRES_USER\n": ""
        content += includeDatabase? "      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}\n": ""
        content += includeDatabase? "      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}\n": ""
        content += includeDatabase? "      - POSTGRES_DB=${POSTGRES_DB}\n": ""
        content += includeDatabase? `    volumes:\n`: ""
        // content += includeDatabase? "      - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql\n": ""
        content += includeDatabase? "      - app-postgres-vol:/var/lib/postgresql/data\n": ""
        content += includeDatabase? `    env_file:\n`: ""
        content += includeDatabase? "      - .env\n": ""
        content += includeDatabase? `    healthcheck:\n`: ""
        content += includeDatabase? '      test: [ "CMD-SHELL", "pg_isready -U postgres" ]\n': ""
        content += includeDatabase? "      interval: 5s\n": ""
        content += includeDatabase? "      timeout: 5s\n": ""
        content += includeDatabase? "      retries: 5\n\n": ""
        content += includeDatabase? `  adminer: \n`: ""
        content += includeDatabase? `    image: adminer\n`: ""
        content += includeDatabase? `    container_name: app-adminer-service\n`: ""
        content += includeDatabase? `    hostname: db\n`: ""
        content += includeDatabase? `    restart: unless-stopped\n`: ""
        content += includeDatabase? `    ports:\n`: ""
        content += includeDatabase? `      - '8080:8080'\n`: ""
        content += includeDatabase? `    depends_on:\n`: ""
        content += includeDatabase? "      db\n": ""
        content += includeDatabase? "        condition: service_healthy\n\n": ""
        content += `  app: \n`
        content += `    build: .\n`
        content += `    container_name: app-fastapi-service\n`
        content += `    hostname: app\n`
        content += `    restart: unless-stopped\n`
        content += `    ports:\n`
        content += `      - '8000:8000'\n`
        content += `    env_file:\n`
        content += "      - .env\n"
        content += includeDatabase?`    depends_on:\n` : ""
        content += includeDatabase?"      db\n" : ""
        content += includeDatabase?"        condition: service_healthy\n\n" : ""
        content += includeDatabase? "volumes:\n": ""
        content += includeDatabase? "  app-postgres-vol:\n": ""
        return content;
    }
}