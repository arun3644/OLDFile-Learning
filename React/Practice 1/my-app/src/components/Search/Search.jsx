import { Input } from "../../components/input/input";
import { Button } from "../Button/Button";
import { useContext } from "react";
import { FormContextObj } from "../../context/FormContext";

export const Search = () => {
    const { setFormClk } = useContext(FormContextObj)
    const handleClick = () => {
        setFormClk(true);
    }
    return (
        <div className="border-2 p-3 border-purple-300 bg-gradient-to-r from-purple-50 to-indigo-50 flex justify-between items-center rounded-lg shadow-sm">
            <Input placeholder="Search students..." cssName="w-128 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <Button onClick={handleClick}  text="Add Student" cssName="ml-3 text-white bg-blue-600 hover:bg-blue-700 border-none rounded-lg px-6 py-2.5 font-semibold shadow-lg hover:shadow-xl transition-all" />
        </div>
    )
}