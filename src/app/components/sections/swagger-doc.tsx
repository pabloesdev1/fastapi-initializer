import SwaggerUIComponent from "../swagger-ui";


export default function SwaggerDocSection() {


    return (
        <>
            {/* Dependencies section */}
            <div className="row mb-5">
                <label className="mb-3">Preview Swagger Documentation</label>
                <div className="col-sm-12">
                    <div className="modal-content"  id="swaggerUI"  style={{"backgroundColor": "white", "height": "350px", "overflow": "auto"}}>
                        <SwaggerUIComponent/>
                    </div>
                </div>
            </div>
        </>
    )
}