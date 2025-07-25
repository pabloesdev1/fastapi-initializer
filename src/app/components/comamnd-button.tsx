
const styles = {
    backgroundColor: '#2b4048',
    color: '#6bccc6',
    borderColor: "#2b4048"
}

export default function CommandButtonComponent({ action, command, onClick }: { action: string, command: string, onClick: any }) {

    return (
        <button
            type="button"
            style={styles}
            onClick={onClick}
            className="btn btn-md btn-outline-info"
        >
            <b>{action}</b> Ctrl+{command}
        </button>
        // <button type="button" className="btn btn-md btn-outline-info"><b>Generate</b> Ctrl+Enter</button>
    )

}
