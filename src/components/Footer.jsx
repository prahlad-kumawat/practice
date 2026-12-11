import Form from "./Form";
function Footer(props) {

    const { brand, model } = props;

    const shoot = (a) => {
        alert(`Great Shot: ${a}`);
    };

    return (
        <>
        <footer>
            <div className="center-wr">
                <h4>Footer</h4>
            </div>
        </footer></>
    );
}

export default Footer;
