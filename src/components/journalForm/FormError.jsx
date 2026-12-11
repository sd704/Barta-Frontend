const FormError = ({ message }) => {
    if (!message) return null;
    return <p role="alert" className="text-sm text-[#ef4444]">{message}</p>;
}

export default FormError;
