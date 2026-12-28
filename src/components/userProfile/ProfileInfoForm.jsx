import { useState, useRef } from "react"
import { useNavigate } from 'react-router-dom'
import { SquarePen, X, Check, User, Camera, ArrowLeft } from "lucide-react"
import { Field, FieldError, Input, TextArea, Select } from "../common/Field"
import Button from "../common/Button"
import IconButton from "../common/IconButton"
import RaisedPanel from "../common/RaisedPanel"
import CardStatusDots from "../common/CardStatusDots"
import { useUpdateUserMutation } from "../../redux/api/userApi"
import imageCompression from "browser-image-compression"
import useToast from "../../hooks/useToast"
import useCyclingIndex from "../../hooks/useCyclingIndex"
import { panelEnter } from "../../utils/animations"
import { NAME_MAX } from "../../utils/validate"

const userOptions = ["firstName", "lastName", "about", "description", "age", "gender", "pfp"]

// With useWebWorker: true, Compression runs in background thread, it prevents UI freezing.
const imageOptions = { initialQuality: 0.6, maxWidthOrHeight: 320, useWebWorker: true }

const selectOptions = { "male": "Male", "female": "Female", "other": "Non-binary", "null": "Prefer not to say" }
const genderOptions = Object.entries(selectOptions).map(([value, label]) => ({ value, label }))

// View mode keeps the old ink text on the flat, disabled fields
const viewText = "disabled:text-ink"

const ProfileInfoForm = ({ user, isEditAllowed }) => {
    const [updateUser, { isLoading: isSaving }] = useUpdateUserMutation()
    const navigate = useNavigate()
    const { ToastComponent, triggerToast } = useToast()
    const [isEditing, setIsEditing] = useState(false)
    const [errorMsg, setError] = useState(null)
    const fileInputRef = useRef(null)

    const [fname, setFName] = useState(user?.firstName)
    const [lname, setLName] = useState(user?.lastName)
    const [about, setAbout] = useState(user?.about)
    const [desc, setDesc] = useState(user?.description)
    const [age, setAge] = useState(user?.age ?? "") // Text while editing, a number (or null) when saved
    const [gender, setGender] = useState(user?.gender)
    const [pfp, setPfp] = useState(user?.pfp)
    const email = user?.email
    const index = useCyclingIndex(isSaving) // dots rotate while saving

    const handleImageUpload = async (e) => {
        const file = e.target.files[0]
        e.target.value = "" // So picking the same file again still fires onChange
        if (!file) return

        try {
            setError(null)
            const compressedFile = await imageCompression(file, imageOptions)
            // Base64 data URL of the compressed file: data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...
            setPfp(await imageCompression.getDataUrlFromFile(compressedFile))
        } catch {
            setError("This picture could not be used. Try a PNG, JPEG or WebP.")
        }
    }

    const handleRefresh = () => {
        setFName(user?.firstName)
        setLName(user?.lastName)
        setAbout(user?.about)
        setDesc(user?.description)
        setAge(user?.age ?? "")
        setGender(user?.gender)
        setPfp(user?.pfp)
        setError(null)
        setIsEditing(false)
    }

    // every() checks if all elements satisfy a condition. If any condition fails → it returns false immediately.
    // An empty field is undefined or null, both mean "not set"
    const compareData = (a, b) => userOptions.every(i => (a[i] ?? null) === (b[i] ?? null))

    const handleSave = async () => {
        try {
            setError(null)

            const updatedUserData = { firstName: fname, lastName: lname, about, description: desc, pfp, age: (age === "" ? null : Number(age)), gender: (gender === "null" ? null : gender) }

            // If user made no changes and clicked save
            if (compareData(user, updatedUserData)) {
                setIsEditing(false)
                const toastProps = { hasPfp: true, pfp: updatedUserData.pfp, text: "No changes made!" }
                triggerToast(toastProps)
                return
            }

            await updateUser(updatedUserData).unwrap()
            setIsEditing(false)
            const toastProps = { hasPfp: true, pfp: updatedUserData.pfp, text: "Changes saved successfully!" }
            triggerToast(toastProps)
        } catch (err) {
            const toastProps = { hasPfp: true, pfp: pfp, text: "Failed to save changes!" }
            triggerToast(toastProps)
            setError(err?.data?.message || "Something went wrong!")
        }
    }

    return (
        <>
            <RaisedPanel {...panelEnter}>
                <div className="mb-8 flex flex-col items-center">

                    {/* Avatar */}
                    <div className="relative">
                        <div className={`overflow-hidden flex size-32 items-center justify-center rounded-full shadow-ink ${pfp ? "bg-divider" : "bg-ink text-page"}`}>
                            {pfp && <img className="w-full h-full object-cover" alt="Profile" src={`${pfp}`} />}
                            {!pfp && <User size={60} />}
                        </div>

                        {/* Image Upload Button */}
                        {isEditing && <IconButton icon={Camera} label="Add Image" variant="accent" className="absolute -bottom-2 -right-4"
                            onClick={() => fileInputRef.current?.click()} />}
                    </div>

                    {/* Name and Email */}
                    {!isEditing && <div className="mt-4 max-w-full text-center text-xl font-mono tracking-widest wrap-break-word">{fname + " " + lname}</div>}
                    {!isEditing && <div className="max-w-full truncate text-sm text-muted">{email}</div>}
                </div>

                {/* Hidden input for file Input, Only accept Images */}
                {isEditing && <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />}

                <div className="flex flex-col gap-4">
                    {isEditing && <div className="grid gap-4 medium:grid-cols-2">
                        <Field label="Firstname" htmlFor="profile-first-name">
                            <Input id="profile-first-name" type="text" maxLength={NAME_MAX} value={fname} onChange={(e) => setFName(e.target.value)} placeholder="Firstname" />
                        </Field>
                        <Field label="Lastname" htmlFor="profile-last-name">
                            <Input id="profile-last-name" type="text" maxLength={NAME_MAX} value={lname} onChange={(e) => setLName(e.target.value)} placeholder="Lastname" />
                        </Field>
                    </div>}

                    {/* LoggedIn user can see this even if about is empty */}
                    {(about || isEditAllowed) && <Field label="About" htmlFor="profile-about">
                        <Input id="profile-about" inset={isEditing} readOnly={!isEditing} disabled={!isEditing} className={viewText} type="text" value={about}
                            onChange={(e) => setAbout(e.target.value)} placeholder="A short tagline..." />
                    </Field>}
                    {(desc || isEditAllowed) && <Field label="Description" htmlFor="profile-description">
                        <TextArea id="profile-description" inset={isEditing} readOnly={!isEditing} disabled={!isEditing} className={viewText} rows={3} value={desc}
                            onChange={(e) => setDesc(e.target.value)} placeholder="Tell us more about yourself..." />
                    </Field>}

                    {!isEditing && (age || gender) && <Field label={age && gender ? "Age, Gender" : (age ? "Age" : "Gender")} htmlFor="profile-age-gender">
                        <Input id="profile-age-gender" inset={false} readOnly disabled className={viewText} type="text"
                            value={age && gender ? `${age}, ${selectOptions[gender]}` : age || selectOptions[gender]} />
                    </Field>}

                    {isEditing && <div className="grid gap-4 medium:grid-cols-2">
                        <Field label="Age" htmlFor="profile-age">
                            {/* Digits only. A number input reports "" for text like "2e", which would clear the age on save */}
                            <Input id="profile-age" type="text" inputMode="numeric" maxLength={3} value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, ""))} placeholder="Age" />
                        </Field>
                        <Field label="Gender" htmlFor="profile-gender">
                            <Select id="profile-gender" value={gender ? gender : "null"} options={genderOptions} onChange={(e) => setGender(e.target.value)} />
                        </Field>
                    </div>}

                    {errorMsg && <FieldError>{errorMsg}</FieldError>}
                </div>

                {/* Submit Button */}
                {isEditAllowed && <div className="mt-8 flex gap-3">
                    {!isEditing && <Button full icon={ArrowLeft} onClick={() => navigate(-1)}>Back</Button>}
                    {!isEditing && <Button full variant="accent" icon={SquarePen} className="shadow-ink" onClick={() => setIsEditing(true)}>Edit</Button>}
                    {isEditing && <Button full icon={X} onClick={handleRefresh}>Cancel</Button>}
                    {isEditing && <Button full variant="accent" icon={Check} className="shadow-ink" onClick={handleSave} disabled={isSaving}>Save</Button>}
                </div>}

                {!isEditAllowed && <div className="mt-8 flex gap-3">
                    <Button full icon={ArrowLeft} onClick={() => navigate(-1)}>Back</Button>
                </div>}

                <CardStatusDots active={index} />
            </RaisedPanel>

            {ToastComponent}
        </>
    )
}

export default ProfileInfoForm