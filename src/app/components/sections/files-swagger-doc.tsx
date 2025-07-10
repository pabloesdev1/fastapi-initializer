// import { useFastAPIProjectContext } from "@/app/contexts/project";
// const { projectName, projectDescription, projectType, pythonVersion, dependencies, setProjectName, setProjectDescription, setPythonVersion, setProjectType, setDependencies, } = useFastAPIProjectContext();

import SwaggerUIComponent from "../swagger-ui";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import '../../styles/custom-react-tabs.css';
import ExplorerComponent from "../explorer";


export default function SwaggerDocSection() {


    return (
        <>
            {/* Dependencies section */}
            <div className="row mb-5">
                {/* <label className="mb-3">Preview Swagger Documentation</label> */}
                <div className="col-sm-12">
                    <Tabs>
                        <TabList>
                            <Tab>Explorer</Tab>
                            <Tab>Preview Swagger Documentation</Tab>
                        </TabList>
                        <TabPanel>
                            {/* <div className="modal-content" id="swaggerUI" style={{ "backgroundColor": "rgb(23, 25, 31)", "height": "375px", "overflow": "auto" }}> */}
                            <div className="modal-content" id="swaggerUI" style={{ "backgroundColor": "#282c34", "height": "430px", /*"overflow": "auto"*/ }}>
                                <ExplorerComponent />
                            </div>
                        </TabPanel>
                        <TabPanel>
                            <div className="modal-content" id="swaggerUI" style={{ "backgroundColor": "white", "height": "430px", /*"overflow": "auto" */}}>
                                <SwaggerUIComponent />
                            </div>
                        </TabPanel>
                    </Tabs>

                </div>
            </div>
        </>
    )
}