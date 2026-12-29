import {redirect} from "next/navigation";

const Home = () => {
    return redirect("/signin");
};

export default Home;