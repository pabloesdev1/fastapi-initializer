
export default function CommandButtonComponent({ action, command }: { action: string, command: string }) {

    return (
        <button type="button" className="btn btn-md btn-outline-info"><b>{action}</b> Ctrl+{command}</button>
        // <button type="button" className="btn btn-md btn-outline-info"><b>Generate</b> Ctrl+Enter</button>
    )

}
