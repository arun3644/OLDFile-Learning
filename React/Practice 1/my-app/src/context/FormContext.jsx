import { createContext, useState } from "react";

export const FormContextObj = createContext();

export const FormContext = ({ children }) => {
    const [formClk, setFormClk] = useState(false);
    const [isEdit, setIsEdit] = useState(false)
    const [currentForm, setCurrentForm] = useState({
        id: 0,
        name: "",
        email: "",
        department: ""
    });
    const [FormDataList, setFormDataList] = useState([ ])
    const value = {
        formClk,
        setFormClk,
        FormDataList,
        setFormDataList,
        currentForm,
        setCurrentForm,
        isEdit,
        setIsEdit
    };

    return (
        <FormContextObj.Provider value={value}>
            {children}
        </FormContextObj.Provider>
    );
};