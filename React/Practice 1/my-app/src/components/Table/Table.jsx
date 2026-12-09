
import { useContext, useState } from "react";
import { FormContextObj } from "../../context/FormContext";
import { Button } from "../Button/Button";

export const Table = () => {
    const { setFormClk, FormDataList, setFormDataList, setCurrentForm, setIsEdit } = useContext(FormContextObj);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const updateData = (id) => {
        setFormClk(true);
        setIsEdit(true);
        const editData = FormDataList.find(d => d.id === id);
        setCurrentForm({
            id: editData.id,
            name: editData.name,
            email: editData.email,
            department: editData.department
        })
    }

    const handleDeleteClick = (id) => {
        setDeleteId(id);
        setShowDeletePopup(true);
    }

    const confirmDelete = () => {
        setFormDataList(prev => prev.filter(data => data.id !== deleteId));
        setShowDeletePopup(false);
        setDeleteId(null);
    }

    const cancelDelete = () => {
        setShowDeletePopup(false);
        setDeleteId(null);
    }

    return (
        <>
            <hr />
            <div className="p-6">
                {FormDataList.length > 0 ?
                    <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200">
                        <table className="w-full border-collapse bg-white">
                            <thead>
                                <tr className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                                    <th className="p-4 text-left font-semibold">Name</th>
                                    <th className="p-4 text-left font-semibold">Email</th>
                                    <th className="p-4 text-left font-semibold">Department</th>
                                    <th className="p-4 text-center font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    FormDataList.map((data, index) => (
                                        <tr key={data.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-purple-50 transition-colors border-b border-gray-200`}>
                                            <td className="p-4">{data.name}</td>
                                            <td className="p-4">{data.email}</td>
                                            <td className="p-4">{data.department}</td>
                                            <td className="p-4">
                                                <div className="flex justify-center gap-3">
                                                    <Button text="Edit" cssName="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" onClick={() => updateData(data.id)} />
                                                    <Button text="Delete" cssName="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" onClick={() => handleDeleteClick(data.id)} />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div> :
                    <div className="text-center mt-10 p-10 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-dashed border-purple-300">
                        <p className="text-gray-700 text-xl font-semibold">No records to display</p>
                        <p className="text-gray-500 text-sm mt-3">Click "Add Student" to create your first entry</p>
                    </div>
                }
            </div>

            {showDeletePopup && (
                <div className="form-modal-overlay">
                    <div className="form-container w-96">
                        <div className="form-header bg-gradient-to-r from-rose-600 to-red-600 text-white p-4 text-center">
                            <h2 className="text-xl font-bold m-0">Confirm Delete</h2>
                        </div>
                        <div className="p-8 text-center">
                            <p className="text-gray-700 text-lg mb-8 font-medium">Are you sure you want to delete this record?</p>
                            <div className="flex justify-center gap-4">
                                <Button 
                                    text="Cancel" 
                                    cssName="bg-gray-500 hover:bg-gray-600 text-white px-8 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" 
                                    onClick={cancelDelete} 
                                />
                                <Button 
                                    text="Delete" 
                                    cssName="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all border-none" 
                                    onClick={confirmDelete} 
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
