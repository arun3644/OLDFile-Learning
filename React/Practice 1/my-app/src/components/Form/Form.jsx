import { useContext, useState } from "react";
import { FormContextObj } from "../../context/FormContext";
import { Button } from "../Button/Button";
import { Header } from "../Header/Header";

export const Form = () => {
    const addFormData = (data) => {
        data.id = FormDataList.length + 1;
        setFormDataList(prev => [...prev, data]);
        setCurrentForm({ id: 0, name: '', email: '', department: '' })
    }
    const { formClk, setFormClk, FormDataList, setFormDataList, currentForm, setCurrentForm, isEdit, setIsEdit } = useContext(FormContextObj);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        const errors = validateForm();
        console.log("submitted", currentForm)
        if (Object.keys(errors).length === 0) {
            addFormData(currentForm);
            setFormClk(false)

            setTouched({
                name: false,
                email: false,
                department: false
            })

            console.log(currentForm);
        }
        else {
            setErrors(errors);
            setTouched({
                name: true,
                email: true,
                department: true
            })
        }
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCurrentForm(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }))
        }
    }

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({
            ...prev,
            [name]: true
        }))
    }
    const validateForm = () => {
        const newErrors = {};

        if (!currentForm.name) {
            newErrors.name = 'Username required';
        } else if (currentForm.name.length < 3) {
            newErrors.name = 'Username must be 3+ characters';
        }

        if (!currentForm.email) {
            newErrors.email = 'Email required';
        } else if (!currentForm.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            newErrors.email = 'Invalid email format';
        }

        if (!currentForm.department) {
            newErrors.department = 'Department required';
        }

        return newErrors;
    };

    function handleSave(e, id) {
        e.preventDefault();
        const errors = validateForm();
        if (Object.keys(errors).length === 0) {
            setFormDataList(prev =>
                prev.map(data =>
                    data.id === id ? { ...data, ...currentForm } : data
                )
            );
            setFormClk(false);
            setIsEdit(false);
            setCurrentForm({ id: 0, name: '', email: '', department: '' });
            setTouched({
                name: false,
                email: false,
                department: false
            });
        }
        else {
            setErrors(errors);
            setTouched({
                name: true,
                email: true,
                department: true
            })
        }
    }
    return (
        <div className="form-modal-overlay">
            <div className="form-container">
                <Header title="STUDENT INFO" cssName="text-center" headerCSS="form-header" />
                <form action="" onSubmit={handleSubmit} className="form">
                    <div className="form-group">
                        <div className="flex flex-col mb-2">
                            <label htmlFor="name" className="mb-1">Name</label>
                            <input type="text" name="name" value={currentForm.name} onChange={handleChange} onBlur={handleBlur} className="border border-gray-400 rounded p-2" />
                            {errors.name && touched.name && <div className="err-msg">{errors.name}</div>}
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="flex flex-col mb-2">
                            <label htmlFor="email" className="mb-1">Email</label>
                            <input type="text" name="email" value={currentForm.email} onChange={handleChange} onBlur={handleBlur} className="border border-gray-400 rounded p-2" />
                            {errors.email && touched.email && <div className="err-msg">{errors.email}</div>}
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="flex flex-col mb-2">
                            <label htmlFor="department" className="mb-1">Department</label>
                            <input type="text" name="department" value={currentForm.department} onChange={handleChange} onBlur={handleBlur} className="border border-gray-400 rounded p-2" />
                            {errors.department && touched.department && <div className="err-msg">{errors.department}</div>}
                        </div>
                    </div>
                </form>
                <footer className="form-footer p-4">
                    <Button onClick={() => setFormClk(false)} text="Cancel" cssName="bg-gray-600 hover:bg-gray-700 text-white px-8 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" />
                    {!isEdit ?
                        <Button onClick={handleSubmit} text="Submit" cssName="bg-green-600 hover:bg-green-700 text-white px-8 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" />
                        : <Button onClick={(e) => handleSave(e, currentForm.id)} text="Update" cssName="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" />
                    }
                </footer>
            </div>
        </div>
    )
}