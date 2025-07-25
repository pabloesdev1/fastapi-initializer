import Image from "next/image";
import { useState } from "react";
import CommandButtonComponent from "../comamnd-button";
import { generateProjectZip } from "../../utils/zip-generator";
import { useFastAPIProjectContext } from "../../contexts/project";


export default function HeaderSection() {

    const {projectFilesStructure} = useFastAPIProjectContext()
    // const [isGenerating, setIsGenerating] = useState(false);
    const handleGenerate = async () => {
    
        if (!projectFilesStructure) {
            alert('No hay proyecto para generar');
            return;
        }

        // setIsGenerating(true);

        try {
            await generateProjectZip(projectFilesStructure, 'mi-proyecto-fastapi.zip');
            console.log('ZIP generado exitosamente');
        } catch (error) {
            console.error('Error:', error);
            alert('Error al generar el archivo ZIP');
        } finally {
            // setIsGenerating(false);
        }
    };

    return (
        <>
            <div className="col-sm-6">
                <h1>
                    <Image src={"https://cdn.worldvectorlogo.com/logos/fastapi.svg"} width={35} height={35} alt=""/>
                    <span style={{paddingLeft:10}} id="fastapi-text">FastAPI</span> Initializr
                </h1>
            </div>
            <div className="col-sm-6">
                <div className="btn-group" role="group" aria-label="Basic example" style={{ "float": "right" }}>
                    {/* <CommandButtonComponent action="Explore" command="Space" /> */}
                    <CommandButtonComponent action="Generate" onClick={handleGenerate} command="Enter" />
                </div>
            </div>
        </>
    )

}
