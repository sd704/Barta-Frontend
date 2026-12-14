import { FieldError } from "../common/Field";

const FormError = ({ message }) => {
    if (!message) return null;
    return <FieldError>{message}</FieldError>;
}

export default FormError;
