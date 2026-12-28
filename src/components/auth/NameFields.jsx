import { motion, AnimatePresence } from "motion/react"
import { Field, Input } from "../common/Field"
import { NAME_MAX } from "../../utils/validate"

// First / last name, slides open in signup mode
const NameFields = ({ show, firstName, setFirstName, lastName, setLastName }) => {
    return (
        <AnimatePresence mode="wait">
            {show && (
                <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                    <div className="grid gap-4 pb-4 short:gap-3 short:pb-3 medium:short:grid-cols-2">
                        <Field label="Firstname" htmlFor="Firstname">
                            <Input inset={false} id="Firstname" name="Firstname" type="text" autoComplete="given-name" maxLength={NAME_MAX} value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Enter your firstname" />
                        </Field>
                        <Field label="Lastname" htmlFor="Lastname">
                            <Input inset={false} id="Lastname" name="Lastname" type="text" autoComplete="family-name" maxLength={NAME_MAX} value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Enter your lastname" />
                        </Field>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default NameFields
