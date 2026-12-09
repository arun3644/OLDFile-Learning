
import { Header } from "../../components/Header/Header";
import { Search } from "../../components//Search/Search";
import { Form } from "../../components/Form/Form";
import { Table } from "../../components/Table/Table";
import { useContext } from "react";
import { FormContextObj } from "../../context/FormContext";

const Home = () => {
    const { formClk, setFormClk } = useContext(FormContextObj)
    console.log("home rendered")
    return (
        <>
            <Header title="STUDENT MANAGEMENT SYSTEM" cssName="font-bold text-3xl flex justify-center py-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg text-blue-600" />
            <Search />
            {formClk && <Form />}
            <Table />
        </>
    )
}

export default Home;