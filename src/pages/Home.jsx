import Useeffecthook from "../hooks/Useeffecthook";
import StudentForm from "../hooks/StudentForm";
import StudentManagement from "../hooks/StudentManagement";
function Home(){
    return(
    <>
        <h1>Home</h1>
        <StudentManagement/>
        <StudentForm />
        <Useeffecthook/>
    </>
    );
};
export default Home;