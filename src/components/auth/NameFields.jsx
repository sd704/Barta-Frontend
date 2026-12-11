import { motion, AnimatePresence } from "motion/react"
import InputBox from "../common/InputBox"

// First / last name, slides open in signup mode
const NameFields = ({ show, firstName, setFirstName, lastName, setLastName }) => {
    return (
        <AnimatePresence mode="wait">
            {show && (
                <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}
                    className="m-0">
                    <InputBox label="Firstname" type="text" value={firstName} onChange={setFirstName} placeholder="Enter your firstname" />
                    <InputBox label="Lastname" type="text" value={lastName} onChange={setLastName} placeholder="Enter your lastname" />
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default NameFields
