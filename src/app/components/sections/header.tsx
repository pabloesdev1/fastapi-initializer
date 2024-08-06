import Image from "next/image";
import CommandButtonComponent from "../comamnd-button";

export default function HeaderSection() {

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
                    <CommandButtonComponent action="Explore" command="Space" />
                    <CommandButtonComponent action="Generate" command="Enter" />
                </div>
            </div>
        </>
    )

}
