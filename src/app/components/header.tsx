import CommandButtonComponent from "./comamnd-button";

export default function HeaderSection() {

    return (
        <div className="row">
            <div className="col-sm-6">
                <h1>
                    <img src="https://cdn.worldvectorlogo.com/logos/fastapi.svg" width="40px" alt="" />
                    <span id="fastapi-text">FastAPI</span> Initializr
                </h1>
            </div>
            <div className="col-sm-6">
                <div className="btn-group" role="group" aria-label="Basic example" style={{"float": "right"}}>
                    <CommandButtonComponent action="Explore" command="Space" />
                    <CommandButtonComponent action="Generate" command="Enter" />
                </div>
            </div>
        </div>
    )

}
